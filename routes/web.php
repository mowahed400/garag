<?php

use App\Http\Controllers\LocaleController;
use Illuminate\Support\Facades\Route;

// شاشة البداية (Figma 23:662)
Route::inertia('/', 'auth/Splash')->name('home');

Route::put('locale', [LocaleController::class, 'update'])->name('locale.update');

require __DIR__.'/admin.php';
require __DIR__.'/settings.php';
