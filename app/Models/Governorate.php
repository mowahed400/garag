<?php

namespace App\Models;

use App\Site\SiteContent;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * Active governorates can be chosen in the garage sign-up form; those with
 * `in_directory` also have an explore page.
 *
 * @property string $slug
 * @property bool $in_directory
 */
#[Fillable(['slug', 'translations', 'in_directory', 'is_active', 'sort'])]
class Governorate extends SiteContent
{
    protected $attributes = ['translations' => '{}'];

    /** @return HasMany<Garage, $this> */
    public function garages(): HasMany
    {
        return $this->hasMany(Garage::class);
    }

    /** @return HasMany<GarageApplication, $this> */
    public function applications(): HasMany
    {
        return $this->hasMany(GarageApplication::class);
    }

    /** @return array<string, string> */
    protected function casts(): array
    {
        return [...parent::casts(), 'in_directory' => 'boolean'];
    }
}
