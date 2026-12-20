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
        Schema::create('payment_methods', function (Blueprint $table) {
            $table->id();
            $table->string('code', 30)->unique();
            $table->string('name', 100);
            $table->string('qr_image_url', 500)->nullable();
            $table->text('instructions')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('orders', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('order_number', 30)->unique();
            $table->foreignUuid('partner_id')->constrained('partners')->cascadeOnDelete();
            $table->foreignUuid('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->foreignId('payment_method_id')->constrained('payment_methods')->restrictOnDelete();
            $table->enum('fulfillment_method', ['pickup', 'delivery'])->default('pickup');
            $table->enum('status', [
                'pending',
                'accepted',
                'processing',
                'ready_for_pickup',
                'shipped',
                'completed',
                'cancelled',
            ])->default('pending');
            $table->integer('total_items')->default(0);
            $table->integer('total_titles')->default(0);
            $table->decimal('subtotal', 15, 2)->default(0);
            $table->decimal('total_amount', 15, 2)->default(0);
            $table->text('notes')->nullable();
            $table->timestamp('cancel_deadline')->nullable();
            $table->timestamp('cancelled_at')->nullable();
            $table->text('cancel_reason')->nullable();
            $table->timestamps();

            $table->index(['partner_id', 'status']);
            $table->index('created_at');
        });

        Schema::create('order_items', function (Blueprint $table) {
            $table->id();
            $table->foreignUuid('order_id')->constrained('orders')->cascadeOnDelete();
            $table->foreignUuid('book_id')->constrained('books')->restrictOnDelete();
            $table->foreignUuid('variant_id')->nullable()->constrained('book_variants')->nullOnDelete();
            $table->string('title_snapshot', 255);
            $table->string('variant_snapshot', 150)->nullable();
            $table->integer('qty');
            $table->decimal('unit_price', 15, 2);
            $table->decimal('subtotal', 15, 2);
            $table->timestamps();

            $table->index('order_id');
        });

        Schema::create('invoices', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('invoice_number', 30)->unique();
            $table->foreignUuid('order_id')->unique()->constrained('orders')->cascadeOnDelete();
            $table->foreignUuid('partner_id')->constrained('partners')->cascadeOnDelete();
            $table->decimal('total_amount', 15, 2)->default(0);
            $table->decimal('paid_amount', 15, 2)->default(0);
            $table->decimal('outstanding_amount', 15, 2)->default(0);
            $table->date('due_date');
            $table->enum('status', ['unpaid', 'partial', 'paid', 'overdue', 'void'])->default('unpaid');
            $table->string('pickup_code', 50)->nullable();
            $table->timestamp('picked_up_at')->nullable();
            $table->foreignUuid('picked_up_by')->nullable()->constrained('users')->nullOnDelete();
            $table->string('pdf_url', 500)->nullable();
            $table->timestamp('issued_at')->useCurrent();
            $table->timestamps();

            $table->index(['partner_id', 'status', 'due_date']);
        });

        Schema::create('payments', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('invoice_id')->constrained('invoices')->cascadeOnDelete();
            $table->foreignUuid('partner_id')->constrained('partners')->cascadeOnDelete();
            $table->foreignId('payment_method_id')->constrained('payment_methods')->restrictOnDelete();
            $table->date('payment_date');
            $table->string('reference_number', 100)->nullable();
            $table->string('proof_file_url', 500);
            $table->decimal('verified_amount', 15, 2)->nullable();
            $table->enum('status', ['pending_verification', 'verified', 'rejected'])
                ->default('pending_verification');
            $table->foreignUuid('verified_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('verified_at')->nullable();
            $table->text('rejection_reason')->nullable();
            $table->timestamp('created_at')->useCurrent();

            $table->index(['invoice_id', 'status']);
        });

        Schema::create('shipments', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('order_id')->unique()->constrained('orders')->cascadeOnDelete();
            $table->enum('source', ['auto', 'partner_upload', 'partner_address'])->default('auto');
            $table->string('label_file_url', 500)->nullable();
            $table->string('recipient_name', 150);
            $table->string('recipient_phone', 20)->nullable();
            $table->text('recipient_address');
            $table->string('sender_name', 150);
            $table->string('sender_store', 150)->nullable();
            $table->string('sender_phone', 20)->nullable();
            $table->text('sender_address')->nullable();
            $table->string('courier_awb', 100)->nullable();
            $table->boolean('is_printed')->default(false);
            $table->timestamp('printed_at')->nullable();
            $table->foreignUuid('printed_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('created_at')->useCurrent();

            $table->index(['is_printed', 'created_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('shipments');
        Schema::dropIfExists('payments');
        Schema::dropIfExists('invoices');
        Schema::dropIfExists('order_items');
        Schema::dropIfExists('orders');
        Schema::dropIfExists('payment_methods');
    }
};
