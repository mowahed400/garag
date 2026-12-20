<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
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

    public function test_user_profile_tabs_render()
    {
        $this->actingAs(User::factory()->create());

        foreach (['show', 'vehicles', 'bookings', 'fines', 'subscriptions', 'payments'] as $tab) {
            $this->get(route("users.{$tab}", 'U-10428'))->assertOk();
        }

        $this->get('/users/not-an-id')->assertNotFound();
    }

    public function test_garage_details_tabs_and_profiles_render()
    {
        $this->actingAs(User::factory()->create());

        foreach (['show', 'income', 'vehicles', 'vehicles.history', 'staff', 'billing'] as $tab) {
            $this->get(route("garages.{$tab}", 'mansour'))->assertOk();
        }
        foreach (['karrada', 'jadriya', 'shatt', 'nahr'] as $garage) {
            $this->get(route('garages.profile', $garage))->assertOk();
        }

        $this->get('/garages/unknown')->assertNotFound();
    }

    public function test_add_garage_wizard_steps_render()
    {
        $this->actingAs(User::factory()->create());

        $steps = ['garages.create' => 'details', 'garages.create.plan' => 'plan', 'garages.create.review' => 'review'];

        foreach ($steps as $route => $step) {
            $this->get(route($route))
                ->assertOk()
                ->assertInertia(fn (Assert $page) => $page
                    ->component('admin/garages/Create')
                    ->where('step', $step)
                    ->where('garage', null));
        }
    }

    public function test_edit_garage_opens_the_wizard_prefilled_for_each_garage()
    {
        $this->actingAs(User::factory()->create());

        foreach (['mansour', 'karrada', 'jadriya', 'shatt', 'nahr'] as $garage) {
            foreach (['garages.create', 'garages.create.plan', 'garages.create.review'] as $route) {
                $this->get(route($route, ['garage' => $garage]))
                    ->assertOk()
                    ->assertInertia(fn (Assert $page) => $page
                        ->component('admin/garages/Create')
                        ->where('garage', $garage));
            }
        }

        $this->get(route('garages.create', ['garage' => 'unknown']))->assertNotFound();
    }

    public function test_add_garage_wizard_requires_login()
    {
        foreach (['garages.create', 'garages.create.plan', 'garages.create.review'] as $route) {
            $this->get(route($route))->assertRedirect(route('login'));
        }
    }
}
