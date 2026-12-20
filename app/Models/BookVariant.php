<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class BookVariant extends Model
{
    use HasUuids;

    protected $fillable = ['book_id', 'option1_id', 'option2_id', 'sku', 'price', 'discount_price', 'is_active'];

    protected function casts(): array
    {
        return [
            'price' => 'float',
            'discount_price' => 'float',
            'is_active' => 'boolean',
        ];
    }

    public function book(): BelongsTo
    {
        return $this->belongsTo(Book::class);
    }

    public function option1(): BelongsTo
    {
        return $this->belongsTo(BookVariationOption::class, 'option1_id');
    }

    public function option2(): BelongsTo
    {
        return $this->belongsTo(BookVariationOption::class, 'option2_id');
    }
}
