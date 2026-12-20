# Prompt 1: Auth (Splash, Login, 2FA)

```
Read docs/masteradmin-brief.md and docs/masteradmin-checklist.md.
Build: شاشة البداية، تسجيل الدخول، التحقق الثنائي.
- Split layout: dark navy branding panel ("إدارة مركزية. رؤية أوضح." + 3 info rows) + white form panel, exactly as in Figma.
- Real Fortify auth: restyle the existing login and 2FA views; after successful 2FA → نظرة عامة.
- Disable public registration in Fortify; add an AdminSeeder with one admin account (credentials from .env, documented in the README).
- Both languages, RTL/LTR correct.
Follow the per-page workflow in the brief.
```
