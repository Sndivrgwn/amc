<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\SoftDeletes;

class Book extends Model
{
    use HasUuids, SoftDeletes;

    protected $fillable = [
        'title',
        'subtitle',
        'sku',
        'isbn',
        'category_id',
        'publisher_id',
        'hpp',
        'price',
        'discount_price',
        'cover_type',
        'language',
        'page_count',
        'weight_gram',
        'publish_year',
        'description',
        'status',
        'created_by',
    ];

    protected function casts(): array
    {
        return [
            'hpp' => 'float',
            'price' => 'float',
            'discount_price' => 'float',
            'page_count' => 'integer',
            'weight_gram' => 'integer',
            'publish_year' => 'integer',
        ];
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    public function publisher(): BelongsTo
    {
        return $this->belongsTo(Publisher::class);
    }

    public function authors(): BelongsToMany
    {
        return $this->belongsToMany(Author::class, 'book_authors')
            ->withPivot('sort_order')
            ->orderByPivot('sort_order');
    }

    public function images(): HasMany
    {
        return $this->hasMany(BookImage::class)->orderByDesc('is_primary')->orderBy('sort_order');
    }

    public function variationGroups(): HasMany
    {
        return $this->hasMany(BookVariationGroup::class)->orderBy('position');
    }

    public function variants(): HasMany
    {
        return $this->hasMany(BookVariant::class);
    }

    public function stock(): HasOne
    {
        return $this->hasOne(Stock::class);
    }
}
