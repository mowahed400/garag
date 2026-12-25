<?php

namespace App\Site;

use App\Models\Garage;
use App\Models\Governorate;

/** Everything the dashboard can edit on the website besides interface texts. */
final class ContentTypes
{
    /** Names of the website icon set (SiteIcon.vue). */
    public const ICONS = [
        'car', 'bolt', 'fuel', 'pin', 'receipt', 'qr', 'lock', 'clock', 'chart',
        'store', 'download', 'chat', 'sign', 'plus',
    ];

    /** @return array<string, ContentType> */
    public static function all(): array
    {
        $feature = [Field::translated('title'), Field::translated('body', long: true), Field::icon()];
        $step = [Field::translated('title'), Field::translated('body', long: true)];

        $types = [
            new ContentType('governorates', [
                Field::translated('name'),
                Field::translated('description', long: true, required: false),
                Field::translated('cta', required: false),
                Field::text('slug', ['max:60', 'regex:/^[a-z0-9]+(-[a-z0-9]+)*$/'], hint: true),
                Field::toggle('in_directory'),
            ], Governorate::class),
            new ContentType('garages', [
                Field::translated('name'),
                Field::translated('address'),
                Field::record('governorate_id', 'governorates'),
                Field::text('code', ['max:20']),
                Field::number('spots', 65000, required: false),
                Field::number('map_x', 100, default: 50),
                Field::number('map_y', 100, default: 50),
            ], Garage::class),
            new ContentType('services', [
                Field::translated('title'),
                Field::translated('summary', long: true),
                Field::translated('detail', long: true),
                Field::translated('chip'),
                Field::icon(),
                Field::toggle('available'),
            ]),
            new ContentType('trust', $feature),
            new ContentType('garajy', $feature),
            new ContentType('owner-steps', $step),
            new ContentType('apps', [
                Field::translated('name'),
                Field::translated('audience'),
                Field::translated('body', long: true),
                Field::translated('preview_title'),
                Field::translated('preview_subtitle'),
                Field::translated('preview_heading'),
                ...array_merge(...array_map(fn (int $row) => [
                    Field::translated("preview_row{$row}_title"),
                    Field::translated("preview_row{$row}_subtitle"),
                ], [1, 2, 3])),
                Field::translated('preview_action'),
                Field::select('tone', ['green', 'sky']),
                Field::url('app_store_url'),
                Field::url('google_play_url'),
            ]),
            new ContentType('privacy', $step),
            new ContentType('terms', $step),
            new ContentType('assistant', [
                Field::translated('question'),
                Field::translated('answer', long: true),
                Field::translated('link_label', required: false),
                Field::select('link', ['explore', 'governorates', 'services', 'apps', 'register'], required: false),
            ]),
        ];

        return array_column($types, null, 'key');
    }

    public static function get(string $key): ContentType
    {
        return self::all()[$key] ?? abort(404);
    }
}
