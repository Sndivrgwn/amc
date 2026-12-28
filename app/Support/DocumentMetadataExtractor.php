<?php

namespace App\Support;

use Illuminate\Http\UploadedFile;
use ZipArchive;

class DocumentMetadataExtractor
{
    /**
     * Extract printable document metadata (title, page count, paper size) from an uploaded file.
     *
     * @return array{
     *     title: string|null,
     *     page_count: int|null,
     *     paper_size: string|null,
     *     extension: string,
     *     original_name: string,
     *     size_kb: int,
     *     is_printable_document: bool
     * }
     */
    public static function extract(UploadedFile $file): array
    {
        $originalName = $file->getClientOriginalName();
        $extension = strtolower($file->getClientOriginalExtension() ?: $file->extension() ?: '');
        $sizeKb = max(1, (int) round(($file->getSize() ?: 0) / 1024));
        $realPath = $file->getRealPath();

        $printableExtensions = ['pdf', 'doc', 'docx', 'ppt', 'pptx', 'png', 'jpg', 'jpeg', 'webp'];
        $isPrintable = in_array($extension, $printableExtensions, true);

        $title = null;
        $pageCount = null;
        $paperSize = null;

        if ($realPath !== false && is_file($realPath)) {
            if ($extension === 'pdf') {
                $pdfMeta = self::extractFromPdf($realPath);
                $title = $pdfMeta['title'];
                $pageCount = $pdfMeta['page_count'];
                $paperSize = $pdfMeta['paper_size'];
            } elseif ($extension === 'docx') {
                $docxMeta = self::extractFromDocx($realPath);
                $title = $docxMeta['title'];
                $pageCount = $docxMeta['page_count'];
                $paperSize = $docxMeta['paper_size'];
            }
        }

        if ($title === null || $title === '') {
            $title = self::titleFromFilename($originalName);
        }

        return [
            'title' => $title,
            'page_count' => $pageCount,
            'paper_size' => $paperSize,
            'extension' => $extension,
            'original_name' => $originalName,
            'size_kb' => $sizeKb,
            'is_printable_document' => $isPrintable,
        ];
    }

    /**
     * @return array{title: string|null, page_count: int|null, paper_size: string|null}
     */
    private static function extractFromPdf(string $path): array
    {
        $contents = @file_get_contents($path);
        if (! is_string($contents) || $contents === '') {
            return ['title' => null, 'page_count' => null, 'paper_size' => null];
        }

        // 1. Page count: prefer the maximum /Count value inside /Type /Pages dictionaries
        $pageCount = null;
        $counts = [];

        if (preg_match_all('/\/Type\s*\/Pages\b[^<>]*?\/Count\s+(\d+)/s', $contents, $matches)) {
            foreach ($matches[1] as $val) {
                $counts[] = (int) $val;
            }
        }
        if (preg_match_all('/\/Count\s+(\d+)[^<>]*?\/Type\s*\/Pages\b/s', $contents, $matches)) {
            foreach ($matches[1] as $val) {
                $counts[] = (int) $val;
            }
        }

        if (! empty($counts)) {
            $maxCount = max($counts);
            if ($maxCount > 0) {
                $pageCount = $maxCount;
            }
        }

        if ($pageCount === null) {
            $leafCount = preg_match_all('/\/Type\s*\/Page(?![a-zA-Z0-9])/', $contents);
            if (is_int($leafCount) && $leafCount > 0) {
                $pageCount = $leafCount;
            }
        }

        // 2. Title from PDF Info dictionary
        $title = null;
        if (preg_match('/\/Title\s*\(([^)]{1,240})\)/', $contents, $titleMatch)) {
            $candidate = str_replace(['\\(', '\\)', '\\\\'], ['(', ')', '\\'], $titleMatch[1]);
            $candidate = trim(preg_replace('/[\x00-\x1F\x7F]+/', ' ', $candidate) ?? '');

            if (self::isMeaningfulTitle($candidate)) {
                $title = $candidate;
            }
        }

        // 3. Paper size from /MediaBox [x1 y1 x2 y2] (in PDF points, 1 pt = 1/72 in)
        $paperSize = null;
        if (preg_match('/\/MediaBox\s*\[\s*([0-9.\-]+)\s+([0-9.\-]+)\s+([0-9.\-]+)\s+([0-9.\-]+)\s*\]/', $contents, $box)) {
            $widthPt = abs((float) $box[3] - (float) $box[1]);
            $heightPt = abs((float) $box[4] - (float) $box[2]);
            $paperSize = self::detectPaperSizeFromPoints($widthPt, $heightPt);
        }

        return [
            'title' => $title,
            'page_count' => $pageCount,
            'paper_size' => $paperSize,
        ];
    }

    /**
     * @return array{title: string|null, page_count: int|null, paper_size: string|null}
     */
    private static function extractFromDocx(string $path): array
    {
        if (! class_exists(ZipArchive::class)) {
            return ['title' => null, 'page_count' => null, 'paper_size' => null];
        }

        $zip = new ZipArchive;
        if ($zip->open($path) !== true) {
            return ['title' => null, 'page_count' => null, 'paper_size' => null];
        }

        $title = null;
        $pageCount = null;
        $paperSize = null;

        try {
            $appXml = $zip->getFromName('docProps/app.xml');
            if (is_string($appXml) && preg_match('/<Pages>(\d+)<\/Pages>/i', $appXml, $m)) {
                $pages = (int) $m[1];
                if ($pages > 0) {
                    $pageCount = $pages;
                }
            }

            $coreXml = $zip->getFromName('docProps/core.xml');
            if (is_string($coreXml) && preg_match('/<dc:title>([^<]{1,240})<\/dc:title>/i', $coreXml, $m)) {
                $candidate = trim(html_entity_decode($m[1], ENT_QUOTES | ENT_XML1, 'UTF-8'));
                if (self::isMeaningfulTitle($candidate)) {
                    $title = $candidate;
                }
            }

            $docXml = $zip->getFromName('word/document.xml');
            if (is_string($docXml) && preg_match('/<w:pgSz\b[^>]*w:w="(\d+)"[^>]*w:h="(\d+)"/i', $docXml, $m)) {
                // DOCX dimensions are in twips (1 pt = 20 twips)
                $widthPt = ((float) $m[1]) / 20.0;
                $heightPt = ((float) $m[2]) / 20.0;
                $paperSize = self::detectPaperSizeFromPoints($widthPt, $heightPt);
            }
        } finally {
            $zip->close();
        }

        return [
            'title' => $title,
            'page_count' => $pageCount,
            'paper_size' => $paperSize,
        ];
    }

    public static function detectPaperSizeFromPoints(float $widthPt, float $heightPt): ?string
    {
        if ($widthPt <= 0 || $heightPt <= 0) {
            return null;
        }

        $short = min($widthPt, $heightPt);
        $long = max($widthPt, $heightPt);

        // Standard dimensions in points (tolerance ±25 pt)
        $standards = [
            'A4' => [595.0, 842.0],
            'B5' => [499.0, 709.0], // ISO B5
            'B5_JIS' => [516.0, 729.0], // JIS B5
            'A5' => [420.0, 595.0],
        ];

        $bestMatch = null;
        $bestDiff = PHP_FLOAT_MAX;

        foreach ($standards as $label => [$stdShort, $stdLong]) {
            $diff = abs($short - $stdShort) + abs($long - $stdLong);
            if (abs($short - $stdShort) <= 25.0 && abs($long - $stdLong) <= 25.0 && $diff < $bestDiff) {
                $bestDiff = $diff;
                $bestMatch = $label === 'B5_JIS' ? 'B5' : $label;
            }
        }

        return $bestMatch;
    }

    public static function titleFromFilename(string $filename): ?string
    {
        $base = pathinfo($filename, PATHINFO_FILENAME);
        $cleaned = trim(preg_replace('/[_\-]+/', ' ', $base) ?? '');
        $cleaned = trim(preg_replace('/\s+/', ' ', $cleaned) ?? '');

        if ($cleaned === '' || ! self::isMeaningfulTitle($cleaned)) {
            return null;
        }

        return mb_substr($cleaned, 0, 180);
    }

    private static function isMeaningfulTitle(string $candidate): bool
    {
        if ($candidate === '' || strlen($candidate) < 2) {
            return false;
        }

        $lower = strtolower($candidate);
        if (in_array($lower, ['untitled', 'document', 'document1', 'doc1', 'file', 'scan', 'image'], true)) {
            return false;
        }

        if (str_starts_with($lower, 'microsoft word -')) {
            return false;
        }

        return true;
    }
}
