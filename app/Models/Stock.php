<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Stock extends Model
{
    public const CREATED_AT = null;

    protected $fillable = ['book_id', 'total_qty', 'reserved_qty', 'minimum_stock'];

    protected function casts(): array
    {
        return [
            'total_qty' => 'integer',
            'reserved_qty' => 'integer',
            'available_qty' => 'integer',
            'minimum_stock' => 'integer',
        ];
    }

    public function book(): BelongsTo
    {
        return $this->belongsTo(Book::class);
    }

    public function movements(): HasMany
    {
        return $this->hasMany(StockMovement::class)->orderByDesc('created_at');
    }
}
