<?php

namespace App\Http\Controllers\Site;

use App\Http\Controllers\Controller;
use App\Models\SiteLocale;
use App\Site\SiteLocales;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

/** The website's language and dialect switch. */
class SiteLocaleController extends Controller
{
    public function update(Request $request, SiteLocales $locales): RedirectResponse
    {
        $validated = $request->validate([
            'locale' => ['required', 'string', Rule::in($locales->active()->map(fn (SiteLocale $locale) => $locale->code))],
        ]);

        $request->session()->put('site_locale', $validated['locale']);

        return back();
    }
}
