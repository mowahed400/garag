<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

/**
 * A website text edited in the dashboard. Texts without a row use the copy
 * shipped in resources/site-copy.
 *
 * @property string $locale
 * @property string $key
 * @property string $value
 */
#[Fillable(['locale', 'key', 'value'])]
class SiteText extends Model {}
