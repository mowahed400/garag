<?php

namespace App\Site;

use App\Models\SiteText;
use Illuminate\Container\Attributes\Scoped;

/**
 * Interface texts of the website. resources/site-copy/<locale>.json ships the
 * original wording; site_texts holds what was edited in the dashboard. A
 * locale only needs the texts that differ from its fallback.
 */
#[Scoped]
class SiteCopy
{
    /** Has every key; also the type source of the frontend's `t()`. */
    private const REFERENCE = 'ar';

    /** @var array<string, array<string, string>> */
    private array $shipped = [];

    public function __construct(private readonly SiteLocales $locales) {}

    /** @return list<string> */
    public function keys(): array
    {
        return array_keys($this->shipped(self::REFERENCE));
    }

    /** @return array<string, string> */
    public function shipped(string $locale): array
    {
        return $this->shipped[$locale] ??= $this->read($locale);
    }

    /** @return array<string, string> */
    public function edited(string $locale): array
    {
        return SiteText::query()->where('locale', $locale)->pluck('value', 'key')->all();
    }

    /**
     * Every text as visitors of this locale see it.
     *
     * @return array<string, string>
     */
    public function for(string $locale): array
    {
        return $this->resolve($this->locales->chain($locale));
    }

    /**
     * What the locale shows where it has no text of its own.
     *
     * @return array<string, string>
     */
    public function inherited(string $locale): array
    {
        return $this->resolve(array_values(array_diff($this->locales->chain($locale), [$locale])));
    }

    /**
     * @param  list<string>  $chain
     * @return array<string, string>
     */
    private function resolve(array $chain): array
    {
        $edited = SiteText::query()->whereIn('locale', $chain)->get()->groupBy('locale');
        $copy = $this->shipped(self::REFERENCE);

        foreach (array_reverse($chain) as $code) {
            $copy = [
                ...$copy,
                ...$this->shipped($code),
                ...($edited->get($code)?->pluck('value', 'key')->all() ?? []),
            ];
        }

        return array_intersect_key($copy, $this->shipped(self::REFERENCE));
    }

    /** @return array<string, string> */
    private function read(string $locale): array
    {
        $path = resource_path('site-copy/'.basename($locale).'.json');

        return is_file($path) ? json_decode((string) file_get_contents($path), true, flags: JSON_THROW_ON_ERROR) : [];
    }
}
