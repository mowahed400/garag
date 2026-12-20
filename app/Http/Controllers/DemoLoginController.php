<?php

namespace App\Http\Controllers;

use App\Models\User;
use Database\Seeders\AdminSeeder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

/**
 * One-click sign-in as the seeded admin, for local/development only.
 * The route is registered only in config('admin.demo_login_environments'),
 * and the environment is checked again here.
 */
class DemoLoginController extends Controller
{
    public static function enabled(): bool
    {
        return app()->environment(config('admin.demo_login_environments'));
    }

    public function store(Request $request): RedirectResponse
    {
        abort_unless(self::enabled(), 404);

        $admin = User::where('email', config('admin.email'))->first();

        if (! $admin) {
            (new AdminSeeder)->run();
            $admin = User::where('email', config('admin.email'))->firstOrFail();
        }

        Auth::login($admin);
        $request->session()->regenerate();

        return redirect()->intended(config('fortify.home'));
    }
}
