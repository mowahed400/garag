<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class LocaleTest extends TestCase
{
    use RefreshDatabase;

    public function test_arabic_is_the_default_regardless_of_browser_language()
    {
        $this->withHeader('Accept-Language', 'en-US,en;q=0.9')
            ->get(route('login'))
            ->assertSee('lang="ar" dir="rtl"', false);
    }

    public function test_the_switch_changes_the_locale()
    {
        $this->put(route('locale.update'), ['locale' => 'en'])->assertRedirect();

        $this->get(route('login'))->assertSee('lang="en" dir="ltr"', false);
    }

    public function test_unsupported_locales_are_rejected()
    {
        $this->put(route('locale.update'), ['locale' => 'fr'])->assertSessionHasErrors('locale');
    }
}
