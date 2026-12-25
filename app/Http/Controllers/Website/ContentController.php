<?php

namespace App\Http\Controllers\Website;

use App\Http\Controllers\Controller;
use App\Models\Governorate;
use App\Site\ContentType;
use App\Site\ContentTypes;
use App\Site\Field;
use App\Site\SiteContent;
use App\Site\SiteLocales;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Lists of the website (governorates, garages, service cards, legal
 * sections…). One screen serves every type defined in ContentTypes.
 */
class ContentController extends Controller
{
    public function __construct(private readonly SiteLocales $locales) {}

    public function index(string $type): Response
    {
        $content = ContentTypes::get($type);
        $title = $content->translated()[0]->name;

        return Inertia::render('admin/website/Content', [
            'type' => $type,
            'types' => array_keys(ContentTypes::all()),
            'items' => $this->ordered($content)->map(fn (SiteContent $item) => [
                'id' => $item->id,
                'title' => $item->text($title),
                'isActive' => $item->is_active,
                // Locales with texts of their own; the rest show their fallback.
                'locales' => $this->locales->all()->pluck('code')
                    ->filter(fn (string $code) => filled($item->translations[$code] ?? []))->values(),
            ]),
            'locales' => $this->locales->all()->map(LanguageController::present(...)),
        ]);
    }

    public function create(string $type): Response
    {
        return $this->form(ContentTypes::get($type), null);
    }

    public function edit(string $type, int $id): Response
    {
        $content = ContentTypes::get($type);

        return $this->form($content, $content->query()->findOrFail($id));
    }

    public function store(Request $request, string $type): RedirectResponse
    {
        $content = ContentTypes::get($type);
        $item = $content->make();
        $item->sort = (int) $content->query()->max('sort') + 1;

        return $this->save($request, $content, $item);
    }

    public function update(Request $request, string $type, int $id): RedirectResponse
    {
        $content = ContentTypes::get($type);

        return $this->save($request, $content, $content->query()->findOrFail($id));
    }

    /** Show or hide the item on the website. */
    public function toggle(string $type, int $id): RedirectResponse
    {
        $item = ContentTypes::get($type)->query()->findOrFail($id);
        $item->forceFill(['is_active' => ! $item->is_active])->save();

        return back();
    }

    /** Swap the item with its neighbour. */
    public function move(Request $request, string $type, int $id): RedirectResponse
    {
        $up = $request->validate(['direction' => ['required', 'in:up,down']])['direction'] === 'up';
        $items = $this->ordered(ContentTypes::get($type))->all();
        $from = array_find_key($items, fn (SiteContent $item) => $item->id === $id) ?? abort(404);
        $to = $from + ($up ? -1 : 1);

        if (isset($items[$to])) {
            [$items[$from], $items[$to]] = [$items[$to], $items[$from]];

            DB::transaction(function () use ($items) {
                foreach ($items as $position => $item) {
                    $item->forceFill(['sort' => $position])->save();
                }
            });
        }

        return back();
    }

    public function destroy(string $type, int $id): RedirectResponse
    {
        $item = ContentTypes::get($type)->query()->findOrFail($id);

        if ($item instanceof Governorate && ($item->garages()->exists() || $item->applications()->exists())) {
            throw ValidationException::withMessages([
                'item' => __('This governorate has garages or requests. Hide it instead.'),
            ]);
        }

        $item->delete();
        Inertia::flash('toast', ['type' => 'success', 'message' => __('Item deleted.')]);

        return back();
    }

    private function form(ContentType $content, ?SiteContent $item): Response
    {
        $translations = [];

        foreach ($this->locales->all() as $locale) {
            foreach ($content->translated() as $field) {
                $translations[$locale->code][$field->name] = $item->translations[$locale->code][$field->name] ?? '';
            }
        }

        $settings = [];

        foreach ($content->settings() as $field) {
            $settings[$field->name] = $item ? $item->setting($field->name) : $field->default;
        }

        return Inertia::render('admin/website/ContentForm', [
            'type' => $content->key,
            'id' => $item?->id,
            'fields' => array_map(fn (Field $field) => [
                'name' => $field->name,
                'type' => $field->type,
                'translatable' => $field->translatable,
                'required' => $field->required,
                'hint' => $field->hint,
                'options' => $field->options,
            ], $content->fields),
            'translations' => $translations,
            'settings' => (object) $settings,
            'isActive' => $item->is_active ?? true,
            'locales' => $this->locales->all()->map(fn ($locale) => [
                ...LanguageController::present($locale),
                'chain' => $this->locales->chain($locale->code),
            ]),
            'defaultLocale' => $this->locales->default()->code,
            'governorates' => $content->key === 'garages'
                ? Governorate::query()->orderBy('sort')->get()->map(fn (Governorate $governorate) => [
                    'value' => (string) $governorate->id,
                    'label' => $governorate->text('name'),
                ])
                : [],
        ]);
    }

    private function save(Request $request, ContentType $content, SiteContent $item): RedirectResponse
    {
        $default = $this->locales->default()->code;
        $codes = $this->locales->all()->pluck('code');
        $rules = ['isActive' => ['required', 'boolean'], 'translations' => ['required', 'array'], 'settings' => ['array']];

        foreach ($content->translated() as $field) {
            foreach ($codes as $code) {
                // Other locales may leave a text empty and use their fallback.
                $required = $field->required && $code === $default ? 'required' : 'nullable';
                $rules["translations.{$code}.{$field->name}"] = [$required, ...$field->rules];
            }
        }

        foreach ($content->settings() as $field) {
            $rules["settings.{$field->name}"] = [$field->required ? 'required' : 'nullable', ...$field->rules];
        }

        // Codes and slugs are the unique columns of the two directory tables.
        foreach (['slug', 'code'] as $unique) {
            if (isset($rules["settings.{$unique}"])) {
                $rules["settings.{$unique}"][] = Rule::unique($item->getTable(), $unique)->ignore($item->id);
            }
        }

        $data = $request->validate($rules, [
            'required' => __('This field is required.'),
            'unique' => __('This value is already used.'),
            'regex' => __('Use lowercase English letters, numbers and hyphens.'),
            'url' => __('Enter a link starting with http:// or https://.'),
            'integer' => __('Enter a whole number.'),
            'min' => __('This number is too small.'),
            'max.numeric' => __('This number is too large.'),
            'max.string' => __('This text is too long.'),
            'exists' => __('This choice is not available.'),
            'in' => __('This choice is not available.'),
        ]);

        // Keep texts of languages that no longer exist, in case they return.
        $translations = array_diff_key($item->translations, array_flip($codes->all()));

        foreach ($data['translations'] as $code => $texts) {
            $translations[$code] = array_filter($texts, filled(...));
        }

        $item->fillSettings($data['settings'] ?? []);
        $item->forceFill(['translations' => array_filter($translations), 'is_active' => $data['isActive']])->save();

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Website content saved.')]);

        return to_route('website.content.index', $content->key);
    }

    /** @return Collection<int, SiteContent> */
    private function ordered(ContentType $content): Collection
    {
        return $content->query()->orderBy('sort')->orderBy('id')->get()->toBase()->values();
    }
}
