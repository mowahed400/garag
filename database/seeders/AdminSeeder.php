<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

/**
 * Creates (or updates) the single master admin account. Public registration
 * is disabled, so this is the only way to get an account.
 *
 * Credentials: ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD in .env.
 */
class AdminSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => env('ADMIN_EMAIL', 'admin@garajy.test')],
            [
                'name' => env('ADMIN_NAME', 'مسؤول المنصة'),
                'password' => env('ADMIN_PASSWORD', 'password'),
                'email_verified_at' => now(),
            ],
        );
    }
}
