<?php

namespace App\Site;

use App\Models\SiteLocale;
use Illuminate\Container\Attributes\Scoped;
use Illuminate\Support\Collection;

/**
 * The website's languages and dialects, loaded once per request, and the one
 * the visitor is using.
 */
#[Scoped]
class SiteLocales
{
    /** @var Collection<int, SiteLocale>|null */
    private ?Collection $all = null;

    private ?SiteLocale $current = null;

    /** @return Collection<int, SiteLocale> */
    public function all(): Collection
    {
        return $this->all ??= SiteLocale::query()->orderBy('sort')->orderBy('id')->get()->toBase();
    }

    /** @return Collection<int, SiteLocale> */
    public function active(): Collection
    {
        return $this->all()->where('is_active', true)->values();
    }

    public function find(?string $code): ?SiteLocale
    {
        return $this->all()->firstWhere('code', $code);
    }

    /** Before the website is seeded, plain Arabic keeps the pages working. */
    public function default(): SiteLocale
    {
        return $this->all()->firstWhere('is_default', true)
            ?? $this->active()->first()
            ?? new SiteLocale(['code' => 'ar', 'name' => 'العربية', 'is_active' => true, 'is_default' => true]);
    }

    public function current(): SiteLocale
    {
        return $this->current ?? $this->default();
    }

    public function use(SiteLocale $locale): void
    {
        $this->current = $locale;
    }

    /**
     * Where to look for a text, in order: the locale, its fallbacks, then the
     * default locale. Egyptian Arabic → Iraqi Arabic, for example.
     *
     * @return list<string>
     */
    public function chain(string $code): array
    {
        $chain = [];

        while ($code !== '' && ! in_array($code, $chain, true)) {
            $chain[] = $code;
            $code = (string) $this->find($code)?->fallback_code;
        }

        $default = $this->default()->code;

        return in_array($default, $chain, true) ? $chain : [...$chain, $default];
    }

    /** Forget the loaded list after a change in the dashboard. */
    public function refresh(): void
    {
        $this->all = null;
        $this->current = null;
    }
}
