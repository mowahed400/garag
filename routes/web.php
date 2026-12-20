<?php

use App\Http\Controllers\DemoLoginController;
use App\Http\Controllers\LocaleController;
use Illuminate\Support\Facades\Route;

// شاشة البداية (Figma 23:662)
Route::inertia('/', 'auth/Splash')->name('home');

Route::put('locale', [LocaleController::class, 'update'])->name('locale.update');

// One-click demo login: local/development environments only.
if (DemoLoginController::enabled()) {
    Route::post('demo-login', [DemoLoginController::class, 'store'])
        ->middleware('guest')
        ->name('demo-login');
}

require __DIR__.'/admin.php';
require __DIR__.'/settings.php';
