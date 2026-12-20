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
        Schema::create('stocks', function (Blueprint $table) {
            $table->id();
            $table->foreignUuid('book_id')->unique()->constrained('books')->cascadeOnDelete();
            $table->integer('total_qty')->default(0);
            $table->integer('reserved_qty')->default(0);
            $table->integer('available_qty')->storedAs('total_qty - reserved_qty');
            $table->integer('minimum_stock')->default(0);
            $table->timestamp('updated_at')->nullable();
        });

        Schema::create('stock_movements', function (Blueprint $table) {
            $table->id();
            $table->foreignId('stock_id')->constrained('stocks')->cascadeOnDelete();
            $table->enum('type', ['stock_in', 'stock_out', 'correction', 'reserved', 'released', 'sold']);
            $table->integer('qty');
            $table->integer('stock_before');
            $table->integer('stock_after');
            $table->integer('reserved_before')->default(0);
            $table->integer('reserved_after')->default(0);
            $table->string('reference_type', 30)->default('manual');
            $table->uuid('reference_id')->nullable();
            $table->text('notes')->nullable();
            $table->foreignUuid('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('created_at')->useCurrent();

            $table->index(['stock_id', 'created_at']);
            $table->index(['reference_type', 'reference_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('stock_movements');
        Schema::dropIfExists('stocks');
    }
};
