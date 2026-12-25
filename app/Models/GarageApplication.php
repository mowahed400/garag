<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * A garage sign-up request from the website. The password is kept hashed for
 * the garage account created once garage accounts exist.
 *
 * @property int $id
 * @property int $governorate_id
 * @property string $name
 * @property string $phone
 * @property string $garage_name
 * @property string $address
 * @property string $password
 * @property string $locale
 * @property string $status
 * @property Carbon $created_at
 * @property-read Governorate $governorate
 */
#[Fillable(['governorate_id', 'name', 'phone', 'garage_name', 'address', 'password', 'locale', 'status'])]
#[Hidden(['password'])]
class GarageApplication extends Model
{
    public const STATUSES = ['new', 'contacted', 'approved', 'rejected'];

    protected $attributes = ['status' => 'new'];

    /** @return BelongsTo<Governorate, $this> */
    public function governorate(): BelongsTo
    {
        return $this->belongsTo(Governorate::class);
    }

    /** @return array<string, string> */
    protected function casts(): array
    {
        return ['password' => 'hashed'];
    }
}
