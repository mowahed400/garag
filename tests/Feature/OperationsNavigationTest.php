<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class OperationsNavigationTest extends TestCase
{
    use RefreshDatabase;

    private function screens(): array
    {
        return [
            '/subscriptions' => ['Index', 'screen', 'subscriptions'],
            '/subscriptions/plans/create' => ['Plan', 'plan', 'create'],
            '/subscriptions/plans/basic' => ['Plan', 'plan', 'basic'],
            '/subscriptions/plans/pro' => ['Plan', 'plan', 'pro'],
            '/subscriptions/plans/enterprise' => ['Plan', 'plan', 'enterprise'],
            '/invoices' => ['Index', 'screen', 'invoices'],
            '/invoices/INV-02541' => ['Index', 'screen', 'invoice'],
            '/fines' => ['Index', 'screen', 'fines'],
            '/fines/VI-00631' => ['Index', 'screen', 'fine'],
            '/support' => ['Index', 'screen', 'support'],
            '/messages' => ['Index', 'screen', 'messages'],
            '/messages/create' => ['MessageFlow', 'stage', 'create'],
            '/messages/create/preview' => ['MessageFlow', 'stage', 'preview'],
            '/messages/log' => ['Index', 'screen', 'messageLog'],
            '/roles' => ['Index', 'screen', 'roles'],
            '/audit-log' => ['Index', 'screen', 'audit'],
        ];
    }

    public function test_operation_screens_require_authentication(): void
    {
        foreach ([...array_keys($this->screens()), '/support/SUP-0184'] as $path) {
            $this->get($path)->assertRedirect('/login');
        }
    }

    public function test_operation_routes_render_the_expected_screen_and_state(): void
    {
        $this->actingAs(User::factory()->create());
        foreach ($this->screens() as $path => [$component, $prop, $value]) {
            $this->get($path)->assertOk()->assertInertia(fn (Assert $page) => $page
                ->component("admin/operations/{$component}")
                ->where($prop, $value));
        }
        $this->get('/support/SUP-0184')->assertOk()->assertInertia(fn (Assert $page) => $page->component('admin/operations/SupportThread'));
    }

    public function test_unknown_records_are_not_mapped_to_another_record(): void
    {
        $this->actingAs(User::factory()->create());
        foreach (['/subscriptions/plans/unknown', '/invoices/INV-UNKNOWN', '/fines/VI-UNKNOWN', '/support/SUP-UNKNOWN'] as $path) {
            $this->get($path)->assertNotFound();
        }
    }

    public function test_demo_forms_do_not_expose_server_mutation_endpoints(): void
    {
        $this->actingAs(User::factory()->create());
        foreach (['/subscriptions/plans/pro', '/support/SUP-0184', '/messages/create', '/messages/create/preview'] as $path) {
            $this->post($path, [])->assertStatus(405);
        }
    }
}
