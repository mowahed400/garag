<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Master Admin dashboard
|--------------------------------------------------------------------------
|
| Static screens built from the Figma design (see docs/masteradmin-checklist.md).
| Only authentication is real; every page renders mock data on the frontend.
| Pages that are not built yet render admin/Placeholder with the nav key
| of their sidebar item.
|
*/

Route::middleware(['auth', 'verified'])->group(function () {
    $placeholder = fn (string $navKey) => ['navKey' => $navKey];

    // 01 · الدخول والقيادة
    Route::inertia('dashboard', 'admin/Overview')->name('dashboard');
    Route::inertia('analytics', 'admin/Analytics')->name('analytics');

    // 02 · الحسابات والتشغيل
    Route::inertia('users', 'admin/users/Index')->name('users.index');

    // ملف المستخدم: one page, one route per tab (النشاط is the default).
    $userTabs = [
        'show' => '',
        'vehicles' => '/vehicles',
        'bookings' => '/bookings',
        'fines' => '/fines',
        'subscriptions' => '/subscriptions',
        'payments' => '/payments',
    ];
    foreach ($userTabs as $tab => $suffix) {
        Route::get("users/{user}{$suffix}", fn (string $user) => Inertia::render('admin/users/Show', [
            'userId' => $user,
            'tab' => $tab === 'show' ? 'activity' : $tab,
        ]))->where('user', 'U-[0-9]+')->name("users.{$tab}");
    }
    Route::inertia('companies', 'admin/Placeholder', $placeholder('nav.companies'))->name('companies.index');
    Route::inertia('garages', 'admin/Placeholder', $placeholder('nav.garages'))->name('garages.index');
    Route::inertia('fuel-stations', 'admin/Placeholder', $placeholder('nav.fuelStations'))->name('fuel-stations.index');
    Route::inertia('team', 'admin/Placeholder', $placeholder('nav.team'))->name('team.index');

    // 03 · الماليات والاشتراكات
    Route::inertia('finance', 'admin/Placeholder', $placeholder('nav.finance'))->name('finance.overview');
    Route::inertia('finance/transfers', 'admin/Placeholder', $placeholder('nav.finance'))->name('finance.transfers.index');
    Route::inertia('subscriptions', 'admin/Placeholder', $placeholder('nav.subscriptions'))->name('subscriptions.index');
    Route::inertia('invoices', 'admin/Placeholder', $placeholder('nav.invoices'))->name('invoices.index');
    Route::inertia('fines', 'admin/Placeholder', $placeholder('nav.fines'))->name('fines.index');

    // 04 · الدعم والاتصالات والإدارة
    Route::inertia('support', 'admin/Placeholder', $placeholder('nav.support'))->name('support.index');
    Route::inertia('messages', 'admin/Placeholder', $placeholder('nav.messages'))->name('messages.index');
    Route::inertia('roles', 'admin/Placeholder', $placeholder('nav.roles'))->name('roles.index');
    Route::inertia('audit-log', 'admin/Placeholder', $placeholder('nav.auditLog'))->name('audit-log');
});
