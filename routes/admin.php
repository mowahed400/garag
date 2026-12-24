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
| All designed screens are implemented; form actions remain frontend simulations.
|
*/

Route::middleware(['auth', 'verified'])->group(function () {
    // 01 · Access & overview
    Route::inertia('dashboard', 'admin/Overview')->name('dashboard');
    Route::inertia('analytics', 'admin/Analytics')->name('analytics');

    // 02 · Accounts & operations
    Route::inertia('users', 'admin/users/Index')->name('users.index');

    // User profile: one page, one route per tab (activity is the default).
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
    // Add garage: three-step wizard (front-end state only). ?garage=<slug>
    // turns it into Edit garage, prefilled from that garage's mock data.
    $wizardSteps = ['create' => ['', 'details'], 'create.plan' => ['/plan', 'plan'], 'create.review' => ['/review', 'review']];
    foreach ($wizardSteps as $name => [$suffix, $step]) {
        Route::get("garages/create{$suffix}", function (Request $request) use ($step) {
            $garage = $request->query('garage');
            abort_unless($garage === null || in_array($garage, ['mansour', 'karrada', 'jadriya', 'shatt', 'nahr'], true), 404);

            return Inertia::render('admin/garages/Create', ['step' => $step, 'garage' => $garage]);
        })->name("garages.{$name}");
    }

    // Garage details: Mansour garage only, one route per tab (overview is the default).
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

    // Garage profile: one template, four garages.
    Route::get('garages/{garage}/profile', fn (string $garage) => Inertia::render('admin/garages/Profile', [
        'garage' => $garage,
    ]))->where('garage', 'karrada|jadriya|shatt|nahr')->name('garages.profile');
    // Fuel stations directory → station details; Add fuel station doubles as
    // Edit station with ?station=<slug> (front-end only form).
    $stations = ['mansour', 'shatt', 'mosul'];
    Route::inertia('fuel-stations', 'admin/fuel-stations/Index')->name('fuel-stations.index');
    Route::get('fuel-stations/create', function (Request $request) use ($stations) {
        $station = $request->query('station');
        abort_unless($station === null || in_array($station, $stations, true), 404);

        return Inertia::render('admin/fuel-stations/Form', ['station' => $station]);
    })->name('fuel-stations.create');
    Route::get('fuel-stations/{station}', fn (string $station) => Inertia::render('admin/fuel-stations/Show', [
        'station' => $station,
    ]))->whereIn('station', $stations)->name('fuel-stations.show');

    // Team & supervisors: one page, one route per tab (all team is the default).
    $teamTabs = ['index' => ['', 'all'], 'staff' => ['/garage-staff', 'staff'], 'supervisors' => ['/supervisors', 'supervisors']];
    foreach ($teamTabs as $name => [$suffix, $tab]) {
        Route::inertia("team{$suffix}", 'admin/team/Index', ['tab' => $tab])->name("team.{$name}");
    }
    // Add member; ?member=<id> turns it into Edit assignment (front-end only form).
    $members = ['SP-014', 'IN-032', 'OP-062', 'OP-081'];
    Route::get('team/create', function (Request $request) use ($members) {
        $member = $request->query('member');
        abort_unless($member === null || in_array($member, $members, true), 404);

        return Inertia::render('admin/team/Form', ['memberId' => $member]);
    })->name('team.create');
    Route::get('team/{member}', fn (string $member) => Inertia::render('admin/team/Show', [
        'memberId' => $member,
    ]))->where('member', '[A-Z]{2}-[0-9]{3}')->name('team.show');

    // 03 · Finance & subscriptions
    $financeScreens = [
        'overview' => ['', 'overview'],
        'revenue' => ['/revenue', 'revenue'],
        'platform-wallet' => ['/platform-wallet', 'platform'],
        'payments.index' => ['/payments', 'payments'],
        'wallets.index' => ['/garage-wallets', 'wallets'],
        'transfers.index' => ['/transfers', 'transfers'],
    ];
    foreach ($financeScreens as $name => [$suffix, $screen]) {
        Route::inertia("finance{$suffix}", 'admin/finance/Index', ['screen' => $screen])->name("finance.{$name}");
    }
    // Only the payment and garage with designed detail data are linked.
    Route::inertia('finance/payments/{payment}', 'admin/finance/Index', ['screen' => 'payment'])
        ->where('payment', 'PAY-07942')->name('finance.payments.show');
    Route::inertia('finance/garage-wallets/{garage}', 'admin/finance/Index', ['screen' => 'wallet'])
        ->where('garage', 'mansour')->name('finance.wallets.show');
    Route::inertia('finance/garage-wallets/{garage}/transfers', 'admin/finance/Index', ['screen' => 'walletTransfers'])
        ->where('garage', 'mansour')->name('finance.wallets.transfers');
    Route::inertia('finance/transfers/{transfer}', 'admin/finance/Index', ['screen' => 'transfer'])
        ->where('transfer', 'ST-0708')->name('finance.transfers.show');
    // Frontend-only simulation: no transfer POST endpoints or bank calls.
    foreach (['create' => '/create', 'review' => '/create/review'] as $stage => $suffix) {
        Route::inertia("finance/garage-wallets/{garage}/transfers{$suffix}", 'admin/finance/TransferFlow', ['stage' => $stage])
            ->where('garage', 'mansour')->name("finance.wallets.transfers.{$stage}");
    }
    foreach (['processing', 'completed', 'failed'] as $stage) {
        Route::inertia("finance/garage-wallets/{garage}/transfers/{transfer}/{$stage}", 'admin/finance/TransferFlow', ['stage' => $stage])
            ->where('garage', 'mansour')->where('transfer', 'ST-0712')->name("finance.wallets.transfers.{$stage}");
    }
    // Standalone subscription, billing and administration screens.
    foreach ([
        'subscriptions' => ['subscriptions.index', 'subscriptions'],
        'invoices' => ['invoices.index', 'invoices'],
        'fines' => ['fines.index', 'fines'],
        'support' => ['support.index', 'support'],
        'messages' => ['messages.index', 'messages'],
        'messages/log' => ['messages.log', 'messageLog'],
        'roles' => ['roles.index', 'roles'],
        'audit-log' => ['audit-log', 'audit'],
    ] as $path => [$name, $screen]) {
        Route::inertia($path, 'admin/operations/Index', ['screen' => $screen])->name($name);
    }
    Route::get('subscriptions/plans/{plan}', function (string $plan) {
        return Inertia::render('admin/operations/Plan', ['plan' => $plan]);
    })->whereIn('plan', ['create', 'basic', 'pro', 'enterprise'])->name('subscriptions.plans.edit');
    Route::inertia('invoices/{invoice}', 'admin/operations/Index', ['screen' => 'invoice'])
        ->where('invoice', 'INV-02541')->name('invoices.show');
    Route::inertia('fines/{fine}', 'admin/operations/Index', ['screen' => 'fine'])
        ->where('fine', 'VI-00631')->name('fines.show');
    Route::inertia('support/{ticket}', 'admin/operations/SupportThread')
        ->where('ticket', 'SUP-0184')->name('support.show');
    Route::inertia('messages/create', 'admin/operations/MessageFlow', ['stage' => 'create'])->name('messages.create');
    Route::inertia('messages/create/preview', 'admin/operations/MessageFlow', ['stage' => 'preview'])->name('messages.preview');
});
