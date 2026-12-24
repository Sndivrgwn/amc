<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('chat_sessions', function (Blueprint $table) {
            if (! Schema::hasColumn('chat_sessions', 'title')) {
                $table->string('title', 255)->nullable()->after('partner_id');
            }
            if (! Schema::hasColumn('chat_sessions', 'related_order_id')) {
                $table->foreignUuid('related_order_id')->nullable()->after('title')->constrained('orders')->nullOnDelete();
            }
            if (! Schema::hasColumn('chat_sessions', 'ai_summary')) {
                $table->text('ai_summary')->nullable()->after('handled_by');
            }
        });

        Schema::table('messages', function (Blueprint $table) {
            if (! Schema::hasColumn('messages', 'attachment_name')) {
                $table->string('attachment_name', 255)->nullable()->after('attachment_url');
            }
            if (! Schema::hasColumn('messages', 'attachment_size')) {
                $table->string('attachment_size', 50)->nullable()->after('attachment_name');
            }
        });
    }

    public function down(): void
    {
        Schema::table('messages', function (Blueprint $table) {
            if (Schema::hasColumn('messages', 'attachment_size')) {
                $table->dropColumn('attachment_size');
            }
            if (Schema::hasColumn('messages', 'attachment_name')) {
                $table->dropColumn('attachment_name');
            }
        });

        Schema::table('chat_sessions', function (Blueprint $table) {
            if (Schema::hasColumn('chat_sessions', 'ai_summary')) {
                $table->dropColumn('ai_summary');
            }
            if (Schema::hasColumn('chat_sessions', 'related_order_id')) {
                $table->dropConstrainedForeignId('related_order_id');
            }
            if (Schema::hasColumn('chat_sessions', 'title')) {
                $table->dropColumn('title');
            }
        });
    }
};
