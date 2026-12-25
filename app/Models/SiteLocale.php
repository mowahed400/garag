<?php

namespace App\Models;

use App\Site\SiteLocales;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

/**
 * A language or dialect of the public website, e.g. `ar` (Iraqi Arabic),
 * `ar-EG` (Egyptian Arabic) or `en`.
 *
 * @property int $id
 * @property string $code
 * @property string $name
 * @property string|null $dialect
 * @property string $direction
 * @property string $digits
 * @property string|null $fallback_code
 * @property bool $is_active
 * @property bool $is_default
 * @property int $sort
 */
#[Fillable(['code', 'name', 'dialect', 'direction', 'digits', 'fallback_code', 'is_active', 'is_default', 'sort'])]
class SiteLocale extends Model
{
    protected $attributes = [
        'direction' => 'rtl',
        'digits' => 'arab',
        'is_active' => false,
        'is_default' => false,
        'sort' => 0,
    ];

    protected static function booted(): void
    {
        static::saved(fn () => app(SiteLocales::class)->refresh());
        static::deleted(fn () => app(SiteLocales::class)->refresh());
    }

    /** "Arabic · Iraqi", in the language itself. */
    public function label(): string
    {
        return implode(' · ', array_filter([$this->name, $this->dialect]));
    }

    /** The language without its region: `ar` for `ar-EG`. */
    public function language(): string
    {
        return explode('-', $this->code)[0];
    }

    /** @return array<string, string> */
    protected function casts(): array
    {
        return ['is_active' => 'boolean', 'is_default' => 'boolean'];
    }
}
