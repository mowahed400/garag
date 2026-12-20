<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class SetLocale
{
    /**
     * Locales the dashboard is available in. The first one is the default.
     *
     * @var list<string>
     */
    public const SUPPORTED = ['ar', 'en'];

    /**
     * Apply the locale chosen with the language switch, falling back to the
     * configured app locale (Arabic). The browser's language is ignored.
     */
    public function handle(Request $request, Closure $next): Response
    {
        $locale = $request->session()->get('locale', config('app.locale'));

        app()->setLocale(in_array($locale, self::SUPPORTED, true) ? $locale : self::SUPPORTED[0]);

        return $next($request);
    }

    public static function direction(string $locale): string
    {
        return $locale === 'ar' ? 'rtl' : 'ltr';
    }
}
