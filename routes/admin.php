<?php

use Illuminate\Http\Request;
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
    Route::inertia('companies', 'admin/companies/Index')->name('companies.index');
    Route::inertia('garages', 'admin/garages/Index')->name('garages.index');
    // إضافة كراج: three-step wizard (front-end state only). ?garage=<slug>
    // turns it into تعديل الكراج, prefilled from that garage's mock data.
    $wizardSteps = ['create' => ['', 'details'], 'create.plan' => ['/plan', 'plan'], 'create.review' => ['/review', 'review']];
    foreach ($wizardSteps as $name => [$suffix, $step]) {
        Route::get("garages/create{$suffix}", function (Request $request) use ($step) {
            $garage = $request->query('garage');
            abort_unless($garage === null || in_array($garage, ['mansour', 'karrada', 'jadriya', 'shatt', 'nahr'], true), 404);

            return Inertia::render('admin/garages/Create', ['step' => $step, 'garage' => $garage]);
        })->name("garages.{$name}");
    }

    // تفاصيل الكراج: كراج المنصور only, one route per tab (نظرة عامة is the default).
    $garageTabs = [
        'show' => ['', 'overview'],
        'income' => ['/income', 'income'],
        'vehicles' => ['/vehicles', 'vehicles'],
        'vehicles.history' => ['/vehicles/history', 'vehicles-history'],
        'staff' => ['/staff', 'staff'],
        'billing' => ['/billing', 'billing'],
    ];
    foreach ($garageTabs as $name => [$suffix, $tab]) {
        Route::get("garages/{garage}{$suffix}", fn (string $garage) => Inertia::render('admin/garages/Show', [
            'garage' => $garage,
            'tab' => $tab,
        ]))->where('garage', 'mansour')->name("garages.{$name}");
    }

    // ملف كراج: one template, four garages.
    Route::get('garages/{garage}/profile', fn (string $garage) => Inertia::render('admin/garages/Profile', [
        'garage' => $garage,
    ]))->where('garage', 'karrada|jadriya|shatt|nahr')->name('garages.profile');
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
