<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     *
     * Public registration is disabled, so this creates the single master
     * admin account. Credentials come from ADMIN_EMAIL / ADMIN_PASSWORD.
     */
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
