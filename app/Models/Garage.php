<?php

namespace App\Models;

use App\Site\SiteContent;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * A garage listed in the public directory.
 *
 * @property int $governorate_id
 * @property string $code
 * @property int|null $spots Free spots on the map marker: 0 = full, null = unknown
 * @property int $map_x Marker position on the illustrative map, in %
 * @property int $map_y
 */
#[Fillable(['governorate_id', 'code', 'translations', 'spots', 'map_x', 'map_y', 'is_active', 'sort'])]
class Garage extends SiteContent
{
    protected $attributes = ['translations' => '{}'];

    /** @return BelongsTo<Governorate, $this> */
    public function governorate(): BelongsTo
    {
        return $this->belongsTo(Governorate::class);
    }

    /** @return array<string, string> */
    protected function casts(): array
    {
        return [...parent::casts(), 'spots' => 'integer', 'map_x' => 'integer', 'map_y' => 'integer'];
    }
}
