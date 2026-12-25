<?php

namespace App\Http\Middleware;

use App\Models\SiteLocale;
use App\Site\SiteLocales;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\View;
use Symfony\Component\HttpFoundation\Response;

/**
 * The dashboard (ar/en) and the public website (any locale set up in the
 * dashboard, dialects included) each remember their own language.
 */
class SetLocale
{
    /**
     * Locales the dashboard is available in. The first one is the default.
     *
     * @var list<string>
     */
    public const SUPPORTED = ['ar', 'en'];

    public function __construct(private readonly SiteLocales $siteLocales) {}

    /**
     * Apply the locale chosen with the language switch, falling back to the
     * default one (Arabic). The browser's language is ignored.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        if (self::isWebsite($request)) {
            // Drop ?lang from the address, or it would override the switch later.
            if ($request->isMethod('GET') && $request->query->has('lang')) {
                $this->rememberRequested($request);

                return redirect($request->fullUrlWithoutQuery('lang'));
            }

            $site = $this->siteLocale($request);
            $this->siteLocales->use($site);

            app()->setLocale($site->language());
            View::share(['htmlLang' => $site->code, 'htmlDir' => $site->direction]);

            return $next($request);
        }

        $locale = $request->session()->get('locale');

        app()->setLocale(in_array($locale, self::SUPPORTED, true) ? $locale : self::SUPPORTED[0]);
        View::share(['htmlLang' => app()->getLocale(), 'htmlDir' => self::direction(app()->getLocale())]);

        return $next($request);
    }

    public static function isWebsite(Request $request): bool
    {
        return $request->routeIs('home', 'site.*');
    }

    public static function direction(string $locale): string
    {
        return $locale === 'ar' ? 'rtl' : 'ltr';
    }

    /**
     * `?lang=ar-EG` opens the website in that locale and is remembered.
     * Hidden locales can be previewed this way by a signed-in admin only.
     */
    private function rememberRequested(Request $request): void
    {
        $code = $request->query('lang');
        $locale = is_string($code) ? $this->siteLocales->find($code) : null;

        if ($locale && ($locale->is_active || $request->user())) {
            $request->session()->put('site_locale', $locale->code);
        }
    }

    private function siteLocale(Request $request): SiteLocale
    {
        $saved = $this->siteLocales->find($request->session()->get('site_locale'));

        return $saved && ($saved->is_active || $request->user()) ? $saved : $this->siteLocales->default();
    }
}
