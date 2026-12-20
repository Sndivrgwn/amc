<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ArLedgerEntry extends Model
{
    public $timestamps = false;

    protected $fillable = [
        'entry_number',
        'partner_id',
        'entry_type',
        'debit',
        'credit',
        'net_amount',
        'balance_before',
        'balance_after',
        'reference_type',
        'reference_id',
        'description',
        'occurred_at',
    ];

    protected function casts(): array
    {
        return [
            'debit' => 'float',
            'credit' => 'float',
            'net_amount' => 'float',
            'balance_before' => 'float',
            'balance_after' => 'float',
            'occurred_at' => 'datetime',
        ];
    }

    public function partner(): BelongsTo
    {
        return $this->belongsTo(Partner::class);
    }
}
