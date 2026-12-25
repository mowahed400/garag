<?php

namespace Tests\Feature;

use App\Models\Garage;
use App\Models\GarageApplication;
use App\Models\Governorate;
use App\Models\SiteBlock;
use App\Models\SiteLocale;
use App\Models\SiteText;
use App\Models\User;
use Database\Seeders\SiteSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class SiteTest extends TestCase
{
    use RefreshDatabase;

    private const PAGES = [
        'home' => 'site/Home',
        'site.governorates' => 'site/Governorates',
        'site.services' => 'site/Services',
        'site.why' => 'site/WhyGarajy',
        'site.apps' => 'site/Apps',
        'site.privacy' => 'site/Privacy',
        'site.terms' => 'site/Terms',
        'site.garage.register' => 'site/GarageRegister',
        'site.garage.login' => 'site/GarageLogin',
    ];

    protected function setUp(): void
    {
        parent::setUp();

        $this->seed(SiteSeeder::class);
    }

    public function test_every_page_is_public()
    {
        foreach (self::PAGES as $route => $component) {
            $this->get(route($route))
                ->assertOk()
                ->assertInertia(fn (Assert $page) => $page->component($component)->has('site.copy')->has('site.assistant', 3));
        }
    }

    public function test_pages_still_open_before_any_content_exists()
    {
        Garage::query()->delete();
        Governorate::query()->delete();
        SiteBlock::query()->delete();
        SiteLocale::query()->delete();

        foreach (self::PAGES as $route => $component) {
            $this->get(route($route))->assertOk()->assertInertia(fn (Assert $page) => $page->component($component)->where('locale', 'ar'));
        }

        $this->get('/explore')->assertRedirect(route('site.governorates'));
    }

    public function test_explore_opens_listed_governorates_only()
    {
        $this->get('/explore')->assertRedirect('/explore/baghdad');

        $this->get(route('site.explore', 'baghdad'))
            ->assertInertia(fn (Assert $page) => $page
                ->where('governorate.slug', 'baghdad')
                ->has('garages', 3)
                ->has('governorates', 2)
                ->where('alternative', null));

        $this->get(route('site.explore', 'basra'))
            ->assertInertia(fn (Assert $page) => $page->has('garages', 0)->where('alternative.slug', 'baghdad'));

        $this->get('/explore/erbil')->assertNotFound();
        $this->get('/explore/mosul')->assertNotFound();
    }

    public function test_hidden_garages_and_blocks_are_not_sent()
    {
        Garage::query()->where('code', 'BG-014')->update(['is_active' => false]);
        SiteBlock::query()->where('collection', 'services')->orderBy('sort')->firstOrFail()->update(['is_active' => false]);

        $this->get(route('home'))->assertInertia(fn (Assert $page) => $page->has('garages', 2)->has('services', 2));
    }

    public function test_iraqi_arabic_is_the_default_and_the_switch_changes_the_dialect()
    {
        $this->withHeader('Accept-Language', 'en-US')->get(route('home'))
            ->assertSee('<html lang="ar" dir="rtl"', false)
            ->assertInertia(fn (Assert $page) => $page->where('site.copy', fn ($copy) => $copy['site.nav.why'] === 'ليش كراجي؟'));

        $this->put(route('site.locale.update'), ['locale' => 'ar-EG'])->assertRedirect();

        $this->get(route('home'))
            ->assertSee('<html lang="ar-EG" dir="rtl"', false)
            ->assertInertia(fn (Assert $page) => $page
                ->where('locale', 'ar-EG')
                ->where('garages.0.address', 'الكرادة، جنب ساحة كهرمانة')
                // No Egyptian name: the Iraqi one is used.
                ->where('garages.0.name', 'موقف ساحة كهرمانة')
                ->where('site.copy', fn ($copy) => $copy['site.nav.why'] === 'ليه كراجي؟' && $copy['site.nav.home'] === 'الرئيسية'));
    }

    public function test_website_and_dashboard_remember_their_own_language()
    {
        $this->put(route('site.locale.update'), ['locale' => 'en']);

        $this->get(route('home'))->assertSee('lang="en" dir="ltr"', false);
        $this->get(route('login'))->assertSee('lang="ar" dir="rtl"', false);
    }

    public function test_a_link_can_open_the_website_in_a_dialect()
    {
        $this->get('/services?lang=ar-EG&ref=1')->assertRedirect('/services?ref=1');
        $this->get('/services')->assertInertia(fn (Assert $page) => $page->where('locale', 'ar-EG'));
    }

    public function test_hidden_languages_are_for_signed_in_previews_only()
    {
        SiteLocale::query()->where('code', 'ar-EG')->update(['is_active' => false]);

        $this->put(route('site.locale.update'), ['locale' => 'ar-EG'])->assertSessionHasErrors('locale');
        $this->get('/?lang=ar-EG');
        $this->get('/')->assertInertia(fn (Assert $page) => $page->where('locale', 'ar')->has('site.locales', 2));

        $this->actingAs(User::factory()->create())->get('/?lang=ar-EG');
        $this->get('/')->assertInertia(fn (Assert $page) => $page->where('locale', 'ar-EG'));
    }

    public function test_edited_texts_win_and_reach_dialects_without_their_own()
    {
        SiteText::create(['locale' => 'ar', 'key' => 'site.nav.home', 'value' => 'البداية']);
        SiteText::create(['locale' => 'ar', 'key' => 'site.nav.why', 'value' => 'شنو كراجي؟']);

        $this->get('/?lang=ar-EG');
        $this->get('/')->assertInertia(fn (Assert $page) => $page->where(
            'site.copy',
            fn ($copy) => $copy['site.nav.home'] === 'البداية' && $copy['site.nav.why'] === 'ليه كراجي؟',
        ));
    }

    public function test_a_garage_can_apply_with_arabic_digits()
    {
        $this->post(route('site.garage.register.store'), $this->application(['phone' => '٠٧٧٠ ١٢٣ ٤٥٦٧']))
            ->assertSessionHasNoErrors()->assertRedirect();

        $application = GarageApplication::sole();
        $this->assertSame('07701234567', $application->phone);
        $this->assertSame('new', $application->status);
        $this->assertSame('erbil', $application->governorate->slug);
        $this->assertTrue(Hash::check('secret-pass', $application->password));
    }

    public function test_application_errors_use_the_visitors_dialect()
    {
        $this->put(route('site.locale.update'), ['locale' => 'ar-EG']);

        $this->post(route('site.garage.register.store'), $this->application([
            'name' => '', 'phone' => '0123', 'governorate' => 'cairo', 'password' => 'short', 'confirm' => 'other', 'agree' => false,
        ]))->assertSessionHasErrors([
            'name' => 'الخانة دي مطلوبة.',
            'phone' => 'اكتب رقم موبايل عراقي يبدأ بـ ٠٧ ومكوّن من ١١ رقم.',
            'governorate' => 'الاختيار ده مش متاح.',
            'password' => 'كلمة السر لازم تكون ٨ حروف على الأقل.',
            'confirm' => 'كلمتين السر مش زي بعض.',
            'agree',
        ]);

        $this->assertDatabaseEmpty('garage_applications');
    }

    public function test_shipped_copy_files_match()
    {
        $read = fn (string $locale) => array_keys(json_decode((string) file_get_contents(resource_path("site-copy/{$locale}.json")), true));

        $this->assertSame($read('ar'), $read('en'));
        $this->assertSame([], array_diff($read('ar-EG'), $read('ar')));
    }

    public function test_seeding_again_keeps_dashboard_edits()
    {
        Governorate::query()->where('slug', 'basra')->delete();
        SiteBlock::query()->where('collection', 'trust')->delete();
        $before = [Governorate::count(), Garage::count(), SiteBlock::count(), SiteLocale::count()];

        $this->seed(SiteSeeder::class);

        $this->assertSame($before, [Governorate::count(), Garage::count(), SiteBlock::count(), SiteLocale::count()]);
    }

    /**
     * @param  array<string, mixed>  $changes
     * @return array<string, mixed>
     */
    private function application(array $changes = []): array
    {
        return [
            'name' => 'علي حسن', 'phone' => '07701234567', 'garage_name' => 'كراج النور', 'governorate' => 'erbil',
            'address' => 'شارع ٦٠', 'password' => 'secret-pass', 'confirm' => 'secret-pass', 'agree' => true, ...$changes,
        ];
    }
}
