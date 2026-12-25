<?php

namespace App\Http\Controllers\Website;

use App\Http\Controllers\Controller;
use App\Models\GarageApplication;
use App\Site\SiteLocales;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

/** Garage sign-up requests sent from the website. */
class ApplicationController extends Controller
{
    public function index(Request $request, SiteLocales $locales): Response
    {
        $status = $request->string('status')->toString();
        $status = in_array($status, GarageApplication::STATUSES, true) ? $status : null;

        return Inertia::render('admin/website/Applications', [
            'status' => $status,
            'statuses' => GarageApplication::STATUSES,
            'applications' => GarageApplication::query()->with('governorate')
                ->when($status, fn ($query) => $query->where('status', $status))
                ->latest()->latest('id')->paginate(20)->withQueryString()
                ->through(fn (GarageApplication $application) => [
                    'id' => $application->id,
                    'name' => $application->name,
                    'phone' => $application->phone,
                    'garageName' => $application->garage_name,
                    'governorate' => $application->governorate->text('name'),
                    'address' => $application->address,
                    'locale' => $locales->find($application->locale)?->label() ?? $application->locale,
                    'status' => $application->status,
                    'createdAt' => $application->created_at->toIso8601String(),
                ]),
        ]);
    }

    public function update(Request $request, GarageApplication $application): RedirectResponse
    {
        $application->update($request->validate([
            'status' => ['required', Rule::in(GarageApplication::STATUSES)],
        ]));

        Inertia::flash('toast', ['type' => 'success', 'message' => __('Request status updated.')]);

        return back();
    }
}
