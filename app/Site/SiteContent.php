<?php

namespace App\Site;

use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

/**
 * Base of the website records managed in the dashboard: texts per locale in
 * `translations`, plus a visibility flag and a manual order.
 *
 * @property int $id
 * @property array<string, array<string, string>> $translations
 * @property bool $is_active
 * @property int $sort
 */
abstract class SiteContent extends Model
{
    /** The text for the current website locale, following its fallbacks. */
    public function text(string $field): string
    {
        return $this->textIn($field, app(SiteLocales::class)->current()->code);
    }

    public function textIn(string $field, string $locale): string
    {
        foreach (app(SiteLocales::class)->chain($locale) as $code) {
            if (filled($this->translations[$code][$field] ?? null)) {
                return $this->translations[$code][$field];
            }
        }

        return '';
    }

    /** Value of a non-translatable field. */
    public function setting(string $field): mixed
    {
        return $this->getAttribute($field);
    }

    /** @param array<string, mixed> $settings */
    public function fillSettings(array $settings): static
    {
        return $this->forceFill($settings);
    }

    /** @param Builder<static> $query */
    #[Scope]
    protected function shown(Builder $query): void
    {
        $query->where($this->qualifyColumn('is_active'), true)->orderBy('sort')->orderBy('id');
    }

    /** @return array<string, string> */
    protected function casts(): array
    {
        return ['translations' => 'array', 'is_active' => 'boolean', 'sort' => 'integer'];
    }
}
