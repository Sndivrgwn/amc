<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class CollectionCase extends Model
{
    use HasUuids;

    public const UPDATED_AT = null;

    protected $fillable = [
        'partner_id',
        'invoice_id',
        'status',
        'assigned_to',
        'promise_date',
        'promise_amount',
        'notes',
        'closed_at',
    ];

    protected function casts(): array
    {
        return [
            'promise_date' => 'date',
            'promise_amount' => 'float',
            'closed_at' => 'datetime',
        ];
    }

    public function partner(): BelongsTo
    {
        return $this->belongsTo(Partner::class);
    }

    public function invoice(): BelongsTo
    {
        return $this->belongsTo(Invoice::class);
    }

    public function assignee(): BelongsTo
    {
        return $this->belongsTo(User::class, 'assigned_to');
    }
}
