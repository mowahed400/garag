<?php

use App\Http\Controllers\DemoLoginController;
use App\Http\Controllers\LocaleController;
use App\Http\Controllers\Site\GarageApplicationController;
use App\Http\Controllers\Site\PageController;
use App\Http\Controllers\Site\SiteLocaleController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Mawqif public website (Figma page "Website", 11:630)
|--------------------------------------------------------------------------
|
| Texts, lists and languages are managed in the dashboard (routes/website.php).
| Garage login is still front-end only (see docs/website-checklist.md).
|
*/
Route::get('/', [PageController::class, 'home'])->name('home');

Route::name('site.')->group(function () {
    Route::get('explore', [PageController::class, 'exploreIndex'])->name('explore.index');
    Route::get('explore/{governorate}', [PageController::class, 'explore'])->name('explore');
    Route::get('governorates', [PageController::class, 'governorates'])->name('governorates');
    Route::get('services', [PageController::class, 'servicesPage'])->name('services');
    Route::get('why-garajy', [PageController::class, 'why'])->name('why');
    Route::get('apps', [PageController::class, 'appsPage'])->name('apps');
    Route::get('privacy', [PageController::class, 'privacy'])->name('privacy');
    Route::get('terms', [PageController::class, 'terms'])->name('terms');
    Route::get('garage/register', [GarageApplicationController::class, 'create'])->name('garage.register');
    Route::post('garage/register', [GarageApplicationController::class, 'store'])
        ->middleware('throttle:10,1')
        ->name('garage.register.store');
    Route::inertia('garage/login', 'site/GarageLogin')->name('garage.login');
    Route::put('site-locale', [SiteLocaleController::class, 'update'])->name('locale.update');
});

// Splash screen (Figma 23:662): Master Admin entry point
Route::inertia('admin', 'auth/Splash')->name('admin.splash');

Route::put('locale', [LocaleController::class, 'update'])->name('locale.update');

// One-click demo login: local/development environments only.
if (DemoLoginController::enabled()) {
    Route::post('demo-login', [DemoLoginController::class, 'store'])
        ->middleware('guest')
        ->name('demo-login');
}

require __DIR__.'/admin.php';
require __DIR__.'/website.php';
require __DIR__.'/settings.php';
