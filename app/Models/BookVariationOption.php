<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class BookVariationOption extends Model
{
    public $timestamps = false;

    protected $fillable = ['group_id', 'value', 'position'];

    public function group(): BelongsTo
    {
        return $this->belongsTo(BookVariationGroup::class, 'group_id');
    }
}
