<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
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

    public function test_seeder_creates_a_single_verified_admin()
    {
        $this->seed();
        $this->seed();

        $this->assertSame(1, User::count());
        $this->assertNotNull(User::first()->email_verified_at);
    }
}
