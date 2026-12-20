<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminNavigationTest extends TestCase
{
    use RefreshDatabase;

    /** @return list<string> */
    private function sidebarRoutes(): array
    {
        return [
            'dashboard', 'analytics', 'users.index', 'companies.index', 'garages.index',
            'fuel-stations.index', 'team.index', 'finance.overview', 'subscriptions.index',
            'invoices.index', 'fines.index', 'support.index', 'messages.index', 'roles.index',
            'audit-log',
        ];
    }

    public function test_guests_are_redirected_to_login()
    {
        foreach ($this->sidebarRoutes() as $route) {
            $this->get(route($route))->assertRedirect(route('login'));
        }
    }

    public function test_every_sidebar_page_renders_for_the_admin()
    {
        $this->actingAs(User::factory()->create());

        foreach ($this->sidebarRoutes() as $route) {
            $this->get(route($route))->assertOk();
        }
    }
}
