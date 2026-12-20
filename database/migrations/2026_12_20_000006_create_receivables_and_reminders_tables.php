<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('ar_ledger_entries', function (Blueprint $table) {
            $table->id();
            $table->string('entry_number', 30)->unique();
            $table->foreignUuid('partner_id')->constrained('partners')->cascadeOnDelete();
            $table->enum('entry_type', [
                'invoice_issued',
                'payment_received',
                'adjustment',
                'credit_note',
                'refund',
            ]);
            $table->decimal('debit', 15, 2)->default(0);
            $table->decimal('credit', 15, 2)->default(0);
            $table->decimal('net_amount', 15, 2)->default(0);
            $table->decimal('balance_before', 15, 2)->default(0);
            $table->decimal('balance_after', 15, 2)->default(0);
            $table->string('reference_type', 30);
            $table->uuid('reference_id');
            $table->text('description')->nullable();
            $table->timestamp('occurred_at')->useCurrent();

            $table->index(['partner_id', 'occurred_at']);
            $table->index(['reference_type', 'reference_id']);
        });

        Schema::create('collection_cases', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('partner_id')->constrained('partners')->cascadeOnDelete();
            $table->foreignUuid('invoice_id')->nullable()->constrained('invoices')->nullOnDelete();
            $table->enum('status', ['open', 'in_progress', 'promised', 'resolved'])->default('open');
            $table->foreignUuid('assigned_to')->nullable()->constrained('users')->nullOnDelete();
            $table->date('promise_date')->nullable();
            $table->decimal('promise_amount', 15, 2)->nullable();
            $table->text('notes')->nullable();
            $table->timestamp('created_at')->useCurrent();
            $table->timestamp('closed_at')->nullable();

            $table->index(['partner_id', 'status']);
        });

        Schema::create('billing_reminders', function (Blueprint $table) {
            $table->id();
            $table->foreignUuid('partner_id')->constrained('partners')->cascadeOnDelete();
            $table->foreignUuid('invoice_id')->nullable()->constrained('invoices')->nullOnDelete();
            $table->foreignUuid('case_id')->nullable()->constrained('collection_cases')->nullOnDelete();
            $table->enum('channel', ['email', 'whatsapp', 'sms', 'other'])->default('email');
            $table->text('message');
            $table->enum('status', ['queued', 'sent', 'failed', 'read'])->default('queued');
            $table->timestamp('sent_at')->nullable();
            $table->foreignUuid('sent_by')->nullable()->constrained('users')->nullOnDelete();

            $table->index(['partner_id', 'sent_at']);
        });

        Schema::create('notification_preferences', function (Blueprint $table) {
            $table->foreignUuid('user_id')->constrained('users')->cascadeOnDelete();
            $table->enum('channel', ['email', 'whatsapp', 'sms']);
            $table->boolean('is_enabled')->default(true);
            $table->primary(['user_id', 'channel']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('notification_preferences');
        Schema::dropIfExists('billing_reminders');
        Schema::dropIfExists('collection_cases');
        Schema::dropIfExists('ar_ledger_entries');
    }
};
