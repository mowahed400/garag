<?php

use App\Http\Controllers\LocaleController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'Welcome')->name('home');

Route::put('locale', [LocaleController::class, 'update'])->name('locale.update');

require __DIR__.'/admin.php';
require __DIR__.'/settings.php';
