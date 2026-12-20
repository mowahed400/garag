<?php

namespace Tests\Feature;

use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class SiteTest extends TestCase
{
    public function test_the_website_home_page_is_public()
    {
        $this->get(route('home'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('site/Home'));
    }

    public function test_every_static_page_renders()
    {
        $pages = [
            'site.governorates' => 'site/Governorates',
            'site.services' => 'site/Services',
            'site.why' => 'site/WhyGarajy',
            'site.apps' => 'site/Apps',
            'site.privacy' => 'site/Privacy',
            'site.terms' => 'site/Terms',
            'site.garage.register' => 'site/GarageRegister',
            'site.garage.login' => 'site/GarageLogin',
        ];

        foreach ($pages as $route => $component) {
            $this->get(route($route))
                ->assertOk()
                ->assertInertia(fn (Assert $page) => $page->component($component));
        }
    }

    public function test_explore_accepts_known_governorates_only()
    {
        $this->get(route('site.explore', 'basra'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('site/Explore')
                ->where('governorate', 'basra'));

        $this->get('/explore/mosul')->assertNotFound();
        $this->get('/explore')->assertRedirect('/explore/baghdad');
    }
}
