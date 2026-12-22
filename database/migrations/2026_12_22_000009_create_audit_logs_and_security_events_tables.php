<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('audit_logs')) {
            Schema::create('audit_logs', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->foreignUuid('user_id')->nullable()->constrained('users')->nullOnDelete();
                $table->string('module', 50);
                $table->string('action', 100);
                $table->string('entity_type', 150)->nullable();
                $table->string('entity_id', 64)->nullable();
                $table->string('ip_address', 45)->nullable();
                $table->text('user_agent')->nullable();
                $table->json('payload')->nullable();
                $table->timestamp('created_at')->useCurrent();

                $table->index(['module', 'created_at']);
                $table->index(['user_id', 'created_at']);
            });
        }

        if (! Schema::hasTable('security_events')) {
            Schema::create('security_events', function (Blueprint $table) {
                $table->uuid('id')->primary();
                $table->string('event_type', 80);
                $table->string('description', 255);
                $table->string('severity', 20)->default('info');
                $table->foreignUuid('user_id')->nullable()->constrained('users')->nullOnDelete();
                $table->uuid('correlation_id');
                $table->string('endpoint', 200)->nullable();
                $table->string('ip_address', 45)->nullable();
                $table->text('user_agent')->nullable();
                $table->string('integrity_hash', 64);
                $table->timestamp('created_at')->useCurrent();

                $table->index(['severity', 'created_at']);
                $table->index(['event_type', 'created_at']);
            });
        }

        Schema::table('categories', function (Blueprint $table) {
            if (! Schema::hasColumn('categories', 'description')) {
                $table->text('description')->nullable()->after('slug');
            }
            if (! Schema::hasColumn('categories', 'sort_order')) {
                $table->integer('sort_order')->default(0)->after('description');
            }
            if (! Schema::hasColumn('categories', 'status')) {
                $table->string('status', 20)->default('active')->after('sort_order');
            }
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('security_events');
        Schema::dropIfExists('audit_logs');

        Schema::table('categories', function (Blueprint $table) {
            $cols = array_filter(
                ['description', 'sort_order', 'status'],
                fn (string $col) => Schema::hasColumn('categories', $col)
            );
            if ($cols !== []) {
                $table->dropColumn($cols);
            }
        });
    }
};
