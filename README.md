# Garajy (كراجي) Master Admin

Central admin panel of the Garajy garage/parking booking platform, built from the Figma
"Masteradmin dashboard" design. Laravel 13 + Inertia 3 + Vue 3 (TypeScript) + Tailwind 4.

- Arabic (default, right-to-left) and English, switchable from the top bar or the sign-in screens.
- Authentication is real (Laravel Fortify). All 63 admin design frames are implemented with mock data; forms,
  transfer simulations, support replies and messaging operate locally. See [final QA](docs/masteradmin-qa.md).
- Design brief and per-screen checklist: [docs/masteradmin-brief.md](docs/masteradmin-brief.md),
  [docs/masteradmin-checklist.md](docs/masteradmin-checklist.md).

## Setup

```bash
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
npm install
npm run build        # or: composer run dev
```

## Admin account

Public registration and self-service password reset are disabled. `php artisan db:seed`
(or `php artisan db:seed --class=AdminSeeder`) creates the single admin account from `.env`:

| Variable         | Default           |
| ---------------- | ----------------- |
| `ADMIN_NAME`     | مسؤول المنصة      |
| `ADMIN_EMAIL`    | admin@garajy.test |
| `ADMIN_PASSWORD` | password          |

Change `ADMIN_PASSWORD` before deploying. Re-running the seeder updates the same account
(including the password) instead of creating another one.

### Demo login (local / development only)

When `APP_ENV` is `local`, `development` or `dev` (see `config/admin.php`), the login screen
shows a **دخول تجريبي / Demo login** button that signs in as the admin above in one click,
skipping the password and two-factor steps. In any other environment the `POST /demo-login`
route is not registered and the button is not rendered.

## Sign-in flow

`/admin` (شاشة البداية) → `/login` (تسجيل الدخول) → `/two-factor-challenge` (التحقق الثنائي) → `/dashboard` (نظرة عامة).

Two-factor authentication uses an authenticator app (TOTP). The 2FA step only appears once
the admin has turned it on: sign in, open `/settings/security`, enable two-factor
authentication, scan the QR code and confirm with a code. Keep the recovery codes; they
can be used on the 2FA screen instead of an app code.

## Languages

The locale is stored in the session (`PUT /locale`, values `ar` / `en`); Arabic is the
default regardless of the browser language. Interface copy lives in
`resources/js/i18n/ar.ts` (source of truth, copied from Figma) and `en.ts`; server-side
messages in `lang/ar`.

## Checks

```bash
npm run check          # lint + format
npm run types:check
npm run test:frontend  # transfer, plan and message logic (Node 22.6+)
vendor/bin/pint --test
php artisan test       # needs the pdo_sqlite PHP extension (phpunit.xml uses in-memory SQLite)
```
