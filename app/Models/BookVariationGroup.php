<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class BookVariationGroup extends Model
{
    public $timestamps = false;

    protected $fillable = ['book_id', 'name', 'position'];

    public function book(): BelongsTo
    {
        return $this->belongsTo(Book::class);
    }

    public function options(): HasMany
    {
        return $this->hasMany(BookVariationOption::class, 'group_id')->orderBy('position');
    }
}
