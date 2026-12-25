<?php

namespace Database\Seeders;

use App\Models\Garage;
use App\Models\Governorate;
use App\Models\SiteBlock;
use App\Models\SiteLocale;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

/**
 * First content of the public website: the texts of the Figma design in Iraqi
 * Arabic, plus Egyptian Arabic and English. Only empty tables are filled, so
 * running it again never touches what was edited in the dashboard.
 */
class SiteSeeder extends Seeder
{
    private const LOCALES = [
        ['code' => 'ar', 'name' => 'العربية', 'dialect' => 'عراقي', 'is_active' => true, 'is_default' => true],
        ['code' => 'ar-EG', 'name' => 'العربية', 'dialect' => 'مصري', 'fallback_code' => 'ar', 'is_active' => true],
        ['code' => 'en', 'name' => 'English', 'direction' => 'ltr', 'digits' => 'latn', 'fallback_code' => 'ar', 'is_active' => true],
    ];

    public function run(): void
    {
        /** @var array{governorates: list<array<string, mixed>>, garages: list<array<string, mixed>>, blocks: array<string, list<array<string, mixed>>>} $data */
        $data = json_decode((string) file_get_contents(__DIR__.'/data/site.json'), true, flags: JSON_THROW_ON_ERROR);

        DB::transaction(function () use ($data) {
            if (SiteLocale::query()->doesntExist()) {
                foreach (self::LOCALES as $sort => $locale) {
                    SiteLocale::create([...$locale, 'sort' => $sort]);
                }
            }

            if (Governorate::query()->doesntExist()) {
                foreach ($data['governorates'] as $sort => $governorate) {
                    Governorate::create([...$governorate, 'sort' => $sort]);
                }

                $ids = Governorate::query()->pluck('id', 'slug');

                foreach ($data['garages'] as $sort => $garage) {
                    Garage::create([
                        ...collect($garage)->except('governorate')->all(),
                        'governorate_id' => $ids[$garage['governorate']],
                        'sort' => $sort,
                    ]);
                }
            }

            if (SiteBlock::query()->doesntExist()) {
                foreach ($data['blocks'] as $collection => $blocks) {
                    foreach ($blocks as $sort => $block) {
                        SiteBlock::create([...$block, 'collection' => $collection, 'sort' => $sort]);
                    }
                }
            }
        });
    }
}
