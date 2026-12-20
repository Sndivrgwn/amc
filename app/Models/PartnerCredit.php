<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PartnerCredit extends Model
{
    public const CREATED_AT = null;

    protected $fillable = [
        'partner_id',
        'credit_limit',
        'used_amount',
        'reserved_amount',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'credit_limit' => 'float',
            'used_amount' => 'float',
            'reserved_amount' => 'float',
            'available_amount' => 'float',
        ];
    }

    public function partner(): BelongsTo
    {
        return $this->belongsTo(Partner::class);
    }
}
