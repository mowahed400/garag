<?php

namespace App\Http\Controllers\Website;

use App\Http\Controllers\Controller;
use App\Models\SiteText;
use App\Site\SiteCopy;
use App\Site\SiteLocales;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

/** Website texts editor: one locale and one screen's texts at a time. */
class TextController extends Controller
{
    public function edit(Request $request, SiteLocales $locales, SiteCopy $copy): Response
    {
        $locale = $locales->find($request->string('locale')->toString()) ?? $locales->default();
        $groups = collect($copy->keys())->map($this->group(...))->unique()->values();
        $group = $request->string('group')->toString();
        $group = $groups->contains($group) ? $group : $groups->first();

        $shipped = $copy->shipped($locale->code);
        $edited = $copy->edited($locale->code);
        $inherited = $copy->inherited($locale->code);

        return Inertia::render('admin/website/Texts', [
            'locale' => LanguageController::present($locale),
            'locales' => $locales->all()->map(LanguageController::present(...)),
            'group' => $group,
            'groups' => $groups,
            'texts' => collect($copy->keys())
                ->filter(fn (string $key) => $this->group($key) === $group)
                ->map(fn (string $key) => [
                    'key' => $key,
                    // Own text; empty means visitors see the inherited one.
                    'value' => $edited[$key] ?? $shipped[$key] ?? '',
                    'edited' => isset($edited[$key]),
                    'original' => $shipped[$key] ?? null,
                    'inherited' => $inherited[$key] ?? null,
                ])->values(),
        ]);
    }

    public function update(Request $request, SiteLocales $locales, SiteCopy $copy): RedirectResponse
    {
        $data = $request->validate([
            'locale' => ['required', 'string', Rule::in($locales->all()->pluck('code'))],
            'texts' => ['required', 'array', 'max:500'],
            'texts.*.key' => ['required', 'string', Rule::in($copy->keys())],
            'texts.*.value' => ['nullable', 'string', 'max:5000'],
        ]);

        $shipped = $copy->shipped($data['locale']);

        DB::transaction(function () use ($data, $shipped) {
            foreach ($data['texts'] as ['key' => $key, 'value' => $value]) {
                $row = ['locale' => $data['locale'], 'key' => $key];

                // Empty or back to the original wording: nothing to store.
                if (blank($value) || $value === ($shipped[$key] ?? null)) {
                    SiteText::query()->where($row)->delete();
                } else {
                    SiteText::query()->updateOrCreate($row, ['value' => $value]);
                }
            }
        });

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Website texts saved.')]);

        return back();
    }

    /** `site.hero.title` is in the `hero` group, `site.soon` with the shared texts. */
    private function group(string $key): string
    {
        $parts = explode('.', $key);

        return isset($parts[2]) || $key === 'site.brand' ? $parts[1] : 'shared';
    }
}
