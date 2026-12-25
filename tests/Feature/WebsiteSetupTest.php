<?php

namespace Tests\Feature;

use App\Models\Garage;
use App\Models\GarageApplication;
use App\Models\Governorate;
use App\Models\SiteBlock;
use App\Models\SiteLocale;
use App\Models\SiteText;
use App\Models\User;
use App\Site\ContentTypes;
use Database\Seeders\SiteSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class WebsiteSetupTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->seed(SiteSeeder::class);
        $this->actingAs(User::factory()->create());
    }

    public function test_guests_cannot_see_or_change_the_setup()
    {
        auth()->logout();
        $locale = SiteLocale::query()->where('code', 'en')->sole();

        $this->get(route('website.texts.edit'))->assertRedirect(route('login'));
        $this->get(route('website.applications.index'))->assertRedirect(route('login'));
        $this->put(route('website.texts.update'), ['locale' => 'ar', 'texts' => [['key' => 'site.nav.home', 'value' => 'x']]])->assertRedirect(route('login'));
        $this->post(route('website.content.store', 'trust'))->assertRedirect(route('login'));
        $this->delete(route('website.languages.destroy', $locale))->assertRedirect(route('login'));
        $this->assertDatabaseEmpty('site_texts');
        $this->assertModelExists($locale);
    }

    public function test_every_screen_renders()
    {
        $this->get(route('website.index'))->assertRedirect(route('website.texts.edit', absolute: false));

        foreach (['ar', 'ar-EG', 'en'] as $locale) {
            $this->get(route('website.texts.edit', ['locale' => $locale, 'group' => 'hero']))->assertOk()
                ->assertInertia(fn (Assert $page) => $page->component('admin/website/Texts')->where('locale.code', $locale)->has('texts', 7));
        }

        foreach (ContentTypes::all() as $type => $content) {
            $this->get(route('website.content.index', $type))->assertOk();
            $this->get(route('website.content.create', $type))->assertOk();
            $this->get(route('website.content.edit', [$type, $content->query()->firstOrFail()->id]))->assertOk();
        }

        $this->get(route('website.languages.index'))->assertOk();
        $this->get(route('website.applications.index'))->assertOk();
        $this->get('/website/content/unknown')->assertNotFound();
        // An item is only reachable through its own type.
        $this->get(route('website.content.edit', ['trust', SiteBlock::query()->where('collection', 'apps')->firstOrFail()->id]))->assertNotFound();
    }

    public function test_every_group_of_texts_and_every_field_has_a_label()
    {
        $labels = (string) file_get_contents(resource_path('js/i18n/website/ar.ts'));

        $this->get(route('website.texts.edit'))->assertInertia(fn (Assert $page) => $page->where('groups', function ($groups) use ($labels) {
            foreach ($groups as $group) {
                $this->assertStringContainsString("'website.group.{$group}'", $labels);
            }

            return true;
        }));

        foreach (ContentTypes::all() as $type => $content) {
            $this->assertStringContainsString("website.type.{$type}'", $labels);

            foreach ($content->fields as $field) {
                $this->assertStringContainsString("'website.field.{$field->name}'", $labels);

                if ($field->hint) {
                    $this->assertStringContainsString("'website.hint.{$field->name}'", $labels);
                }

                foreach ($field->type === 'select' ? $field->options : [] as $option) {
                    $this->assertStringContainsString("'website.option.{$option}'", $labels);
                }
            }
        }
    }

    public function test_texts_are_saved_and_reset()
    {
        $save = fn (?string $value) => $this->put(route('website.texts.update'), [
            'locale' => 'ar-EG', 'texts' => [['key' => 'site.hero.title', 'value' => $value]],
        ])->assertSessionHasNoErrors();

        $save('ركنتك في إيدك.');
        $this->get('/?lang=ar-EG');
        $this->get('/')->assertInertia(fn (Assert $page) => $page->where('site.copy', fn ($copy) => $copy['site.hero.title'] === 'ركنتك في إيدك.'));

        $save(null);
        $this->assertDatabaseEmpty('site_texts');

        $save('ركنتك أقرب ما تتخيّل.');
        $this->assertDatabaseEmpty('site_texts');

        $this->put(route('website.texts.update'), ['locale' => 'ar', 'texts' => [['key' => 'site.unknown', 'value' => 'x']]])
            ->assertSessionHasErrors('texts.0.key');
    }

    public function test_a_garage_added_in_the_dashboard_appears_on_the_website()
    {
        $basra = Governorate::query()->where('slug', 'basra')->sole();
        $payload = [
            'isActive' => true,
            'translations' => ['ar' => ['name' => 'موقف الكورنيش', 'address' => 'شارع الكورنيش'], 'ar-EG' => ['name' => '', 'address' => 'على الكورنيش'], 'en' => ['name' => null, 'address' => null]],
            'settings' => ['governorate_id' => (string) $basra->id, 'code' => 'BS-001', 'spots' => null, 'map_x' => 40, 'map_y' => 60],
        ];

        $this->post(route('website.content.store', 'garages'), $payload)
            ->assertSessionHasNoErrors()->assertRedirect(route('website.content.index', 'garages'));

        $this->assertSame(['ar', 'ar-EG'], array_keys(Garage::query()->where('code', 'BS-001')->sole()->translations));

        $this->get('/explore/basra?lang=ar-EG');
        $this->get('/explore/basra')->assertInertia(fn (Assert $page) => $page
            ->has('garages', 1)
            ->where('garages.0.name', 'موقف الكورنيش')
            ->where('garages.0.address', 'على الكورنيش')
            ->where('garages.0.spots', null));

        $this->post(route('website.content.store', 'garages'), $payload)->assertSessionHasErrors('settings.code');
    }

    public function test_default_language_is_required_and_links_must_be_http()
    {
        $app = SiteBlock::query()->where('collection', 'apps')->firstOrFail();
        $translations = $app->translations;
        $translations['ar']['name'] = '';

        $this->put(route('website.content.update', ['apps', $app->id]), [
            'isActive' => true, 'translations' => $translations,
            'settings' => ['tone' => 'green', 'app_store_url' => 'javascript:alert(1)', 'google_play_url' => null],
        ])->assertSessionHasErrors(['translations.ar.name', 'settings.app_store_url'])->assertSessionDoesntHaveErrors('translations.ar-EG.name');
    }

    public function test_items_are_reordered_hidden_and_deleted()
    {
        $ids = fn () => SiteBlock::query()->where('collection', 'trust')->orderBy('sort')->pluck('id')->all();
        [$first, $second, $third] = $ids();

        $this->patch(route('website.content.move', ['trust', $third]), ['direction' => 'up']);
        $this->assertSame([$first, $third, $second], $ids());
        $this->patch(route('website.content.move', ['trust', $first]), ['direction' => 'up']);
        $this->assertSame([$first, $third, $second], $ids());

        $this->patch(route('website.content.toggle', ['trust', $first]));
        $this->get('/')->assertInertia(fn (Assert $page) => $page->has('trustPoints', 2)->where('trustPoints.0.id', $third));

        $this->delete(route('website.content.destroy', ['trust', $second]));
        $this->assertSame([$first, $third], $ids());
    }

    public function test_a_governorate_in_use_cannot_be_deleted()
    {
        $baghdad = Governorate::query()->where('slug', 'baghdad')->sole();
        $erbil = Governorate::query()->where('slug', 'erbil')->sole();

        $this->delete(route('website.content.destroy', ['governorates', $baghdad->id]))->assertSessionHasErrors('item');
        $this->delete(route('website.content.destroy', ['governorates', $erbil->id]))->assertSessionHasNoErrors();
        $this->assertModelExists($baghdad);
        $this->assertModelMissing($erbil);
    }

    public function test_a_new_dialect_works_with_its_fallback_before_it_is_translated()
    {
        $this->post(route('website.languages.store'), $this->language(['code' => 'ar-SA', 'dialect' => 'سعودي', 'fallback' => 'ar-EG']))
            ->assertSessionHasNoErrors();

        $this->get('/?lang=ar-SA');
        $this->get('/')->assertInertia(fn (Assert $page) => $page
            ->where('locale', 'ar-SA')
            ->where('site.copy', fn ($copy) => $copy['site.nav.why'] === 'ليه كراجي؟')
            ->where('services.0.title', 'الجراجات ومواقف العربيات'));
    }

    public function test_language_rules()
    {
        $id = SiteLocale::query()->pluck('id', 'code');

        $this->post(route('website.languages.store'), $this->language(['code' => '../x']))->assertSessionHasErrors('code');
        $this->post(route('website.languages.store'), $this->language(['code' => 'en']))->assertSessionHasErrors('code');
        // ar → ar-EG → ar would never end.
        $this->put(route('website.languages.update', $id['ar']), $this->language(['fallback' => 'ar-EG', 'isDefault' => true, 'isActive' => true]))->assertSessionHasErrors('fallback');
        $this->put(route('website.languages.update', $id['ar']), $this->language(['isDefault' => false]))->assertSessionHasErrors('isDefault');
        $this->delete(route('website.languages.destroy', $id['ar']))->assertSessionHasErrors('locale');
        $this->assertSame(3, SiteLocale::count());
    }

    public function test_changing_the_default_language_keeps_a_single_one()
    {
        $egyptian = SiteLocale::query()->where('code', 'ar-EG')->sole();

        $this->put(route('website.languages.update', $egyptian), $this->language(['dialect' => 'مصري', 'fallback' => 'ar', 'isActive' => true, 'isDefault' => true]))
            ->assertSessionHasNoErrors();

        $this->assertSame(['ar-EG'], SiteLocale::query()->where('is_default', true)->pluck('code')->all());
        $this->get('/')->assertInertia(fn (Assert $page) => $page->where('locale', 'ar-EG'));
    }

    public function test_deleting_a_language_removes_its_texts()
    {
        SiteText::create(['locale' => 'en', 'key' => 'site.nav.home', 'value' => 'Start']);

        $this->delete(route('website.languages.destroy', SiteLocale::query()->where('code', 'en')->sole()))->assertSessionHasNoErrors();

        $this->assertDatabaseEmpty('site_texts');
        $this->get('/')->assertInertia(fn (Assert $page) => $page->has('site.locales', 2));
    }

    public function test_applications_are_listed_without_the_password_and_change_status()
    {
        $application = GarageApplication::create([
            'governorate_id' => Governorate::query()->where('slug', 'erbil')->value('id'), 'name' => 'علي', 'phone' => '07701234567',
            'garage_name' => 'كراج النور', 'address' => 'شارع ٦٠', 'password' => 'secret-pass', 'locale' => 'ar-EG',
        ]);

        $this->get(route('website.applications.index'))->assertInertia(fn (Assert $page) => $page
            ->where('applications.data.0.garageName', 'كراج النور')
            ->where('applications.data.0.locale', 'العربية · مصري')
            ->missing('applications.data.0.password'));

        $this->patch(route('website.applications.update', $application), ['status' => 'approved'])->assertSessionHasNoErrors();
        $this->patch(route('website.applications.update', $application), ['status' => 'bogus'])->assertSessionHasErrors('status');
        $this->assertSame('approved', $application->refresh()->status);
        $this->get(route('website.applications.index', ['status' => 'new']))->assertInertia(fn (Assert $page) => $page->has('applications.data', 0));
    }

    /**
     * @param  array<string, mixed>  $changes
     * @return array<string, mixed>
     */
    private function language(array $changes = []): array
    {
        return [
            'name' => 'العربية', 'dialect' => null, 'direction' => 'rtl', 'digits' => 'arab', 'fallback' => null,
            'isActive' => false, 'isDefault' => false, ...$changes,
        ];
    }
}
