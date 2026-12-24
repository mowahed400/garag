<?php

namespace Tests\Feature\Auth;

use App\Http\Controllers\DemoLoginController;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Route;
use Tests\TestCase;

class DemoLoginTest extends TestCase
{
    use RefreshDatabase;

    public function test_demo_login_is_disabled_outside_local_and_development()
    {
        // phpunit.xml runs with APP_ENV=testing.
        $this->assertFalse(DemoLoginController::enabled());
        $this->post('/demo-login')->assertNotFound();
    }

    public function test_demo_login_signs_in_as_the_admin_when_enabled()
    {
        $this->app['env'] = 'local';
        // Routes were registered while booting as "testing"; add it as web.php does in local.
        Route::post('demo-login', [DemoLoginController::class, 'store'])->middleware(['web', 'guest']);

        // Switching to local enables CSRF checks, so provide a real matching session token.
        $this->withSession(['_token' => 'demo-login-test-token'])
            ->post('/demo-login', ['_token' => 'demo-login-test-token'])
            ->assertRedirect(config('fortify.home'));

        $this->assertAuthenticatedAs(User::where('email', config('admin.email'))->first());
    }
}
