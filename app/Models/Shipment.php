<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Shipment extends Model
{
    use HasUuids;

    public const UPDATED_AT = null;

    protected $fillable = [
        'order_id',
        'source',
        'label_file_url',
        'recipient_name',
        'recipient_phone',
        'recipient_address',
        'sender_name',
        'sender_store',
        'sender_phone',
        'sender_address',
        'courier_awb',
        'is_printed',
        'printed_at',
        'printed_by',
    ];

    protected function casts(): array
    {
        return [
            'is_printed' => 'boolean',
            'printed_at' => 'datetime',
        ];
    }

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }

    public function printer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'printed_by');
    }
}
