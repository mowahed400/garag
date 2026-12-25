<?php

namespace App\Models;

use App\Site\SiteContent;
use Illuminate\Database\Eloquent\Attributes\Fillable;

/**
 * One item of a website list (service card, legal section, assistant topic…).
 * The fields of each collection are defined in App\Site\ContentTypes.
 *
 * @property string $collection
 * @property array<string, mixed> $settings
 */
#[Fillable(['collection', 'settings', 'translations', 'is_active', 'sort'])]
class SiteBlock extends SiteContent
{
    protected $attributes = ['settings' => '{}', 'translations' => '{}'];

    public function setting(string $field): mixed
    {
        return $this->settings[$field] ?? null;
    }

    public function fillSettings(array $settings): static
    {
        $this->settings = $settings;

        return $this;
    }

    /** @return array<string, string> */
    protected function casts(): array
    {
        return [...parent::casts(), 'settings' => 'array'];
    }
}
