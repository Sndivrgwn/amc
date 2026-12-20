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
        Schema::create('categories', function (Blueprint $table) {
            $table->id();
            $table->string('name', 100)->unique();
            $table->string('slug', 120)->unique();
            $table->timestamps();
        });

        Schema::create('publishers', function (Blueprint $table) {
            $table->id();
            $table->string('name', 150);
            $table->timestamps();
        });

        Schema::create('authors', function (Blueprint $table) {
            $table->id();
            $table->string('name', 150);
            $table->timestamps();
        });

        Schema::create('books', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('title', 255);
            $table->string('subtitle', 255)->nullable();
            $table->string('sku', 64)->unique()->nullable();
            $table->string('isbn', 20)->unique()->nullable();
            $table->foreignId('category_id')->nullable()->constrained('categories')->nullOnDelete();
            $table->foreignId('publisher_id')->nullable()->constrained('publishers')->nullOnDelete();
            $table->decimal('hpp', 15, 2)->nullable();
            $table->decimal('price', 15, 2)->default(0);
            $table->decimal('discount_price', 15, 2)->nullable();
            $table->enum('cover_type', ['paperback', 'hardcover', 'other'])->default('paperback');
            $table->string('language', 50)->default('Indonesia');
            $table->integer('page_count')->nullable();
            $table->integer('weight_gram')->nullable();
            $table->smallInteger('publish_year')->nullable();
            $table->text('description')->nullable();
            $table->enum('status', ['draft', 'active', 'inactive'])->default('draft');
            $table->foreignUuid('created_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
            $table->softDeletes();

            $table->index(['status', 'category_id']);
        });

        Schema::create('book_authors', function (Blueprint $table) {
            $table->foreignUuid('book_id')->constrained('books')->cascadeOnDelete();
            $table->foreignId('author_id')->constrained('authors')->cascadeOnDelete();
            $table->integer('sort_order')->default(0);
            $table->primary(['book_id', 'author_id']);
        });

        Schema::create('book_images', function (Blueprint $table) {
            $table->id();
            $table->foreignUuid('book_id')->constrained('books')->cascadeOnDelete();
            $table->string('file_url', 500);
            $table->string('alt_text', 255)->nullable();
            $table->boolean('is_primary')->default(false);
            $table->integer('sort_order')->default(0);
            $table->timestamp('created_at')->useCurrent();

            $table->index(['book_id', 'is_primary']);
        });

        Schema::create('book_variation_groups', function (Blueprint $table) {
            $table->id();
            $table->foreignUuid('book_id')->constrained('books')->cascadeOnDelete();
            $table->string('name', 50);
            $table->unsignedTinyInteger('position')->default(1);
        });

        Schema::create('book_variation_options', function (Blueprint $table) {
            $table->id();
            $table->foreignId('group_id')->constrained('book_variation_groups')->cascadeOnDelete();
            $table->string('value', 100);
            $table->integer('position')->default(0);
        });

        Schema::create('book_variants', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('book_id')->constrained('books')->cascadeOnDelete();
            $table->foreignId('option1_id')->constrained('book_variation_options')->cascadeOnDelete();
            $table->foreignId('option2_id')->nullable()->constrained('book_variation_options')->nullOnDelete();
            $table->string('sku', 64)->nullable();
            $table->decimal('price', 15, 2)->default(0);
            $table->decimal('discount_price', 15, 2)->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();

            $table->index(['book_id', 'is_active']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('book_variants');
        Schema::dropIfExists('book_variation_options');
        Schema::dropIfExists('book_variation_groups');
        Schema::dropIfExists('book_images');
        Schema::dropIfExists('book_authors');
        Schema::dropIfExists('books');
        Schema::dropIfExists('authors');
        Schema::dropIfExists('publishers');
        Schema::dropIfExists('categories');
    }
};
