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
        Schema::create('report_exports', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('report_type', 50);
            $table->enum('file_format', ['xlsx', 'csv', 'pdf'])->default('xlsx');
            $table->enum('status', ['queued', 'processing', 'completed', 'failed'])->default('queued');
            $table->unsignedTinyInteger('progress')->default(0);
            $table->date('period_from');
            $table->date('period_to');
            $table->json('filters')->nullable();
            $table->string('file_url', 500)->nullable();
            $table->timestamp('expires_at')->nullable();
            $table->foreignUuid('created_by')->constrained('users')->cascadeOnDelete();
            $table->timestamp('created_at')->useCurrent();

            $table->index(['created_by', 'status']);
        });

        Schema::create('chat_sessions', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('user_id')->constrained('users')->cascadeOnDelete();
            $table->foreignUuid('partner_id')->nullable()->constrained('partners')->nullOnDelete();
            $table->foreignUuid('assigned_agent_id')->nullable()->constrained('users')->nullOnDelete();
            $table->enum('handled_by', ['bot', 'human'])->default('bot');
            $table->enum('status', ['open', 'waiting_agent', 'closed'])->default('open');
            $table->timestamp('started_at')->useCurrent();
            $table->timestamp('handoff_at')->nullable();
            $table->timestamp('ended_at')->nullable();

            $table->index(['status', 'assigned_agent_id']);
        });

        Schema::create('messages', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('session_id')->constrained('chat_sessions')->cascadeOnDelete();
            $table->enum('sender_type', ['user', 'agent', 'bot', 'seller']);
            $table->foreignUuid('sender_id')->nullable()->constrained('users')->nullOnDelete();
            $table->text('message_text')->nullable();
            $table->string('attachment_url', 500)->nullable();
            $table->boolean('is_read')->default(false);
            $table->timestamp('created_at')->useCurrent();

            $table->index(['session_id', 'created_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('messages');
        Schema::dropIfExists('chat_sessions');
        Schema::dropIfExists('report_exports');
    }
};
