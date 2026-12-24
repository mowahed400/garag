<?php

use App\Http\Controllers\DemoLoginController;
use App\Http\Controllers\LocaleController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| مَوقِف public website (Figma page "Website", 11:630)
|--------------------------------------------------------------------------
|
| Static pages; content comes from resources/js/mocks/site.ts. The garage
| register/login forms are front-end only (see docs/website-checklist.md).
|
*/
Route::inertia('/', 'site/Home')->name('home');

Route::name('site.')->group(function () {
    Route::redirect('explore', 'explore/baghdad')->name('explore.index');
    Route::get('explore/{governorate}', fn (string $governorate) => Inertia::render('site/Explore', [
        'governorate' => $governorate,
    ]))->whereIn('governorate', ['baghdad', 'basra'])->name('explore');
    Route::inertia('governorates', 'site/Governorates')->name('governorates');
    Route::inertia('services', 'site/Services')->name('services');
    Route::inertia('why-garajy', 'site/WhyGarajy')->name('why');
    Route::inertia('apps', 'site/Apps')->name('apps');
    Route::inertia('privacy', 'site/Privacy')->name('privacy');
    Route::inertia('terms', 'site/Terms')->name('terms');
    Route::inertia('garage/register', 'site/GarageRegister')->name('garage.register');
    Route::inertia('garage/login', 'site/GarageLogin')->name('garage.login');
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
require __DIR__.'/settings.php';
