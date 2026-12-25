<?php

namespace App\Http\Controllers\Site;

use App\Http\Controllers\Controller;
use App\Models\GarageApplication;
use App\Models\Governorate;
use App\Site\SiteCopy;
use App\Site\SiteLocales;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

/** Garage sign-up form of the website. Requests are reviewed in the dashboard. */
class GarageApplicationController extends Controller
{
    public function create(): Response
    {
        return Inertia::render('site/GarageRegister', [
            'governorates' => Governorate::query()->shown()->get()->map(fn (Governorate $governorate) => [
                'value' => $governorate->slug,
                'label' => $governorate->text('name'),
            ]),
        ]);
    }

    public function store(Request $request, SiteLocales $locales, SiteCopy $copy): RedirectResponse
    {
        $locale = $locales->current()->code;
        $texts = $copy->for($locale);

        $request->merge(['phone' => $this->westernDigits($request->string('phone')->toString())]);

        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'phone' => ['required', 'regex:/^07\d{9}$/'],
            'garage_name' => ['required', 'string', 'max:120'],
            'governorate' => ['required', 'string', Rule::exists('governorates', 'slug')->where('is_active', true)],
            'address' => ['required', 'string', 'max:255'],
            'password' => ['required', 'string', 'min:8', 'max:72'],
            'confirm' => ['required', 'same:password'],
            'agree' => ['accepted'],
        ], [
            'required' => $texts['site.form.required'],
            'string' => $texts['site.form.required'],
            'max' => $texts['site.form.tooLong'],
            'phone.regex' => $texts['site.form.phone'],
            'governorate.exists' => $texts['site.form.unavailable'],
            'password.min' => $texts['site.form.passwordLength'],
            'confirm.same' => $texts['site.form.passwordMatch'],
            'agree.accepted' => $texts['site.form.agree'],
        ]);

        GarageApplication::create([
            'governorate_id' => Governorate::query()->where('slug', $data['governorate'])->value('id'),
            'locale' => $locale,
            ...collect($data)->only(['name', 'phone', 'garage_name', 'address', 'password'])->all(),
        ]);

        return back();
    }

    /** Arabic-Indic digits → Western, spaces removed. */
    private function westernDigits(string $value): string
    {
        return strtr((string) preg_replace('/\s+/u', '', $value), array_combine(mb_str_split('٠١٢٣٤٥٦٧٨٩'), array_map(strval(...), range(0, 9))));
    }
}
