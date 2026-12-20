<?php

declare(strict_types=1);

// Ensure writable /tmp directories exist on Vercel's read-only serverless filesystem
foreach (['/tmp/views', '/tmp/cache'] as $dir) {
    if (! is_dir($dir)) {
        @mkdir($dir, 0755, true);
    }
}

// Forward Vercel serverless requests to Laravel's public entry point
require __DIR__.'/../public/index.php';
