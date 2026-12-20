<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Laravel\Fortify\Features;
use Tests\TestCase;

class AdminSeederTest extends TestCase
{
    use RefreshDatabase;

    public function test_public_registration_is_disabled()
    {
        $this->assertFalse(Features::enabled(Features::registration()));
        $this->get('/register')->assertNotFound();
    }

    public function test_password_reset_is_disabled()
    {
        $this->assertFalse(Features::enabled(Features::resetPasswords()));
        $this->get('/forgot-password')->assertNotFound();
    }

    public function test_splash_screen_is_the_admin_entry_page()
    {
        $this->get(route('admin.splash'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('auth/Splash'));
    }

    public function test_seeder_creates_a_single_verified_admin()
    {
        $this->seed();
        $this->seed();

        $this->assertSame(1, User::count());
        $this->assertNotNull(User::first()->email_verified_at);
    }
}
