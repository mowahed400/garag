<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Master admin account
    |--------------------------------------------------------------------------
    |
    | The single admin account created by AdminSeeder (public registration
    | is disabled).
    |
    */

    'name' => env('ADMIN_NAME', 'مسؤول المنصة'),
    'email' => env('ADMIN_EMAIL', 'admin@garajy.test'),
    'password' => env('ADMIN_PASSWORD', 'password'),

    /*
    |--------------------------------------------------------------------------
    | Demo login
    |--------------------------------------------------------------------------
    |
    | Environments where the login screen shows a one-click "demo login" that
    | signs in as the admin above (skipping password and two-factor). Never
    | add production here.
    |
    */

    'demo_login_environments' => ['local', 'development', 'dev'],

];
