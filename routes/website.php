<?php

use App\Http\Controllers\Website\ApplicationController;
use App\Http\Controllers\Website\ContentController;
use App\Http\Controllers\Website\LanguageController;
use App\Http\Controllers\Website\TextController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Master Admin · Website setup
|--------------------------------------------------------------------------
|
| Real data (not mocks): what is saved here is what visitors of the public
| website see.
|
*/
Route::middleware(['auth', 'verified'])->prefix('website')->name('website.')->group(function () {
    Route::redirect('/', '/website/texts')->name('index');

    Route::get('texts', [TextController::class, 'edit'])->name('texts.edit');
    Route::put('texts', [TextController::class, 'update'])->name('texts.update');

    Route::controller(ContentController::class)->prefix('content/{type}')->name('content.')->group(function () {
        Route::get('/', 'index')->name('index');
        Route::post('/', 'store')->name('store');
        Route::get('create', 'create')->name('create');
        Route::get('{id}/edit', 'edit')->whereNumber('id')->name('edit');
        Route::put('{id}', 'update')->whereNumber('id')->name('update');
        Route::delete('{id}', 'destroy')->whereNumber('id')->name('destroy');
        Route::patch('{id}/toggle', 'toggle')->whereNumber('id')->name('toggle');
        Route::patch('{id}/move', 'move')->whereNumber('id')->name('move');
    });

    Route::get('languages', [LanguageController::class, 'index'])->name('languages.index');
    Route::post('languages', [LanguageController::class, 'store'])->name('languages.store');
    Route::put('languages/{locale}', [LanguageController::class, 'update'])->name('languages.update');
    Route::delete('languages/{locale}', [LanguageController::class, 'destroy'])->name('languages.destroy');

    Route::get('applications', [ApplicationController::class, 'index'])->name('applications.index');
    Route::patch('applications/{application}', [ApplicationController::class, 'update'])->name('applications.update');
});
