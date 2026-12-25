<?php

namespace App\Http\Controllers\Website;

use App\Http\Controllers\Controller;
use App\Models\SiteLocale;
use App\Models\SiteText;
use App\Site\SiteCopy;
use App\Site\SiteLocales;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

/** Languages and dialects of the website. */
class LanguageController extends Controller
{
    public function __construct(private readonly SiteLocales $locales) {}

    public function index(SiteCopy $copy): Response
    {
        $total = count($copy->keys());

        return Inertia::render('admin/website/Languages', [
            'locales' => $this->locales->all()->map(fn (SiteLocale $locale) => [
                ...self::present($locale),
                'ownTexts' => count($copy->shipped($locale->code) + $copy->edited($locale->code)),
                'totalTexts' => $total,
            ]),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validated($request);
        $data['sort'] = (int) $this->locales->all()->max('sort') + 1;

        return $this->save(new SiteLocale(['code' => $data['code']]), $data);
    }

    public function update(Request $request, SiteLocale $locale): RedirectResponse
    {
        return $this->save($locale, $this->validated($request, $locale));
    }

    public function destroy(SiteLocale $locale): RedirectResponse
    {
        if ($locale->is_default) {
            throw ValidationException::withMessages(['locale' => __('The default language cannot be deleted.')]);
        }

        if ($this->locales->all()->contains('fallback_code', $locale->code)) {
            throw ValidationException::withMessages(['locale' => __('Another language falls back to this one.')]);
        }

        DB::transaction(function () use ($locale) {
            SiteText::query()->where('locale', $locale->code)->delete();
            $locale->delete();
        });

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Language deleted.')]);

        return back();
    }

    /** @return array<string, mixed> */
    public static function present(SiteLocale $locale): array
    {
        return [
            'id' => $locale->id,
            'code' => $locale->code,
            'name' => $locale->name,
            'dialect' => $locale->dialect,
            'label' => $locale->label(),
            'direction' => $locale->direction,
            'digits' => $locale->digits,
            'fallback' => $locale->fallback_code,
            'isActive' => $locale->is_active,
            'isDefault' => $locale->is_default,
        ];
    }

    /** @return array<string, mixed> */
    private function validated(Request $request, ?SiteLocale $locale = null): array
    {
        $data = $request->validate([
            // The code links texts to the language, so it is set only once.
            'code' => $locale
                ? ['exclude']
                : ['required', 'string', 'max:20', 'regex:/^[a-z]{2,3}(-[A-Z][a-z]{3})?(-[A-Z]{2})?$/', Rule::unique('site_locales')],
            'name' => ['required', 'string', 'max:60'],
            'dialect' => ['nullable', 'string', 'max:60'],
            'direction' => ['required', 'in:rtl,ltr'],
            'digits' => ['required', 'in:arab,latn'],
            'fallback' => ['nullable', 'string', Rule::in($this->locales->all()->pluck('code'))],
            'isActive' => ['required', 'boolean'],
            'isDefault' => ['required', 'boolean'],
        ], [
            'required' => __('This field is required.'),
            'max' => __('This text is too long.'),
            'code.regex' => __('Enter a language code such as ar-EG or en.'),
            'code.unique' => __('This value is already used.'),
            'in' => __('This choice is not available.'),
        ]);

        $code = $locale->code ?? $data['code'];

        if (filled($data['fallback']) && in_array($code, [$data['fallback'], ...$this->fallbacksOf($data['fallback'])], true)) {
            throw ValidationException::withMessages(['fallback' => __('A language cannot fall back to itself.')]);
        }

        if ($locale?->is_default && ! $data['isDefault']) {
            throw ValidationException::withMessages(['isDefault' => __('Choose another default language first.')]);
        }

        if ($data['isDefault'] && ! $data['isActive']) {
            throw ValidationException::withMessages(['isActive' => __('The default language must be visible.')]);
        }

        return $data;
    }

    /** @return list<string> */
    private function fallbacksOf(string $code): array
    {
        $codes = [];

        while (($code = (string) $this->locales->find($code)?->fallback_code) !== '' && ! in_array($code, $codes, true)) {
            $codes[] = $code;
        }

        return $codes;
    }

    /** @param array<string, mixed> $data */
    private function save(SiteLocale $locale, array $data): RedirectResponse
    {
        DB::transaction(function () use ($locale, $data) {
            if ($data['isDefault']) {
                SiteLocale::query()->where('is_default', true)->update(['is_default' => false]);
            }

            // Compare against the row just changed, not the stale model.
            $locale->exists && $locale->refresh();

            $locale->fill([
                'name' => $data['name'],
                'dialect' => $data['dialect'],
                'direction' => $data['direction'],
                'digits' => $data['digits'],
                'fallback_code' => $data['fallback'],
                'is_active' => $data['isActive'],
                'is_default' => $data['isDefault'],
                'sort' => $data['sort'] ?? $locale->sort,
            ])->save();
        });

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Language saved.')]);

        return back();
    }
}
