<?php

namespace App\Http\Middleware;

use App\Models\SiteBlock;
use App\Models\SiteLocale;
use App\Site\SiteCopy;
use App\Site\SiteLocales;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $site = SetLocale::isWebsite($request) ? app(SiteLocales::class)->current() : null;

        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'locale' => $site->code ?? app()->getLocale(),
            'dir' => $site->direction ?? SetLocale::direction(app()->getLocale()),
            'site' => $site ? fn () => $this->website($site) : null,
            'auth' => [
                'user' => $request->user(),
            ],
            'sidebarOpen' => ! $request->hasCookie('sidebar_state') || $request->cookie('sidebar_state') === 'true',
        ];
    }

    /**
     * What every page of the public website needs: its languages, texts and
     * the assistant's topics.
     *
     * @return array<string, mixed>
     */
    private function website(SiteLocale $current): array
    {
        return [
            'digits' => $current->digits,
            'locales' => app(SiteLocales::class)->active()->map(fn (SiteLocale $locale) => [
                'code' => $locale->code,
                'label' => $locale->label(),
            ]),
            'copy' => app(SiteCopy::class)->for($current->code),
            'assistant' => SiteBlock::query()->where('collection', 'assistant')->shown()->get()
                ->map(fn (SiteBlock $topic) => [
                    'id' => $topic->id,
                    'question' => $topic->text('question'),
                    'answer' => $topic->text('answer'),
                    'link' => $topic->setting('link'),
                    'linkLabel' => $topic->text('link_label'),
                ]),
        ];
    }
}
