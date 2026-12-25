<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Languages and dialects the public website is offered in.
        Schema::create('site_locales', function (Blueprint $table) {
            $table->id();
            $table->string('code', 20)->unique();
            $table->string('name', 60);
            $table->string('dialect', 60)->nullable();
            $table->string('direction', 3)->default('rtl');
            $table->string('digits', 4)->default('arab');
            $table->string('fallback_code', 20)->nullable();
            $table->boolean('is_active')->default(false);
            $table->boolean('is_default')->default(false);
            $table->unsignedInteger('sort')->default(0);
            $table->timestamps();
        });

        // Dashboard edits of the copy shipped in resources/site-copy.
        Schema::create('site_texts', function (Blueprint $table) {
            $table->id();
            $table->string('locale', 20);
            $table->string('key', 100);
            $table->text('value');
            $table->timestamps();
            $table->unique(['locale', 'key']);
        });

        // Lists of cards, steps, legal sections… (see App\Site\ContentTypes).
        Schema::create('site_blocks', function (Blueprint $table) {
            $table->id();
            $table->string('collection', 40);
            $table->json('settings');
            $table->json('translations');
            $table->boolean('is_active')->default(true);
            $table->unsignedInteger('sort')->default(0);
            $table->timestamps();
            $table->index(['collection', 'sort']);
        });

        Schema::create('governorates', function (Blueprint $table) {
            $table->id();
            $table->string('slug', 60)->unique();
            $table->json('translations');
            $table->boolean('in_directory')->default(false);
            $table->boolean('is_active')->default(true);
            $table->unsignedInteger('sort')->default(0);
            $table->timestamps();
        });

        Schema::create('garages', function (Blueprint $table) {
            $table->id();
            $table->foreignId('governorate_id')->constrained()->restrictOnDelete();
            $table->string('code', 20)->unique();
            $table->json('translations');
            $table->unsignedSmallInteger('spots')->nullable();
            $table->unsignedTinyInteger('map_x')->default(50);
            $table->unsignedTinyInteger('map_y')->default(50);
            $table->boolean('is_active')->default(true);
            $table->unsignedInteger('sort')->default(0);
            $table->timestamps();
        });

        // Requests sent from the website's garage sign-up form.
        Schema::create('garage_applications', function (Blueprint $table) {
            $table->id();
            $table->foreignId('governorate_id')->constrained()->restrictOnDelete();
            $table->string('name', 120);
            $table->string('phone', 20)->index();
            $table->string('garage_name', 120);
            $table->string('address');
            $table->string('password');
            $table->string('locale', 20);
            $table->string('status', 20)->default('new')->index();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('garage_applications');
        Schema::dropIfExists('garages');
        Schema::dropIfExists('governorates');
        Schema::dropIfExists('site_blocks');
        Schema::dropIfExists('site_texts');
        Schema::dropIfExists('site_locales');
    }
};
