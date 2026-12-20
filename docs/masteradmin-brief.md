# Garajy (كراجي) Master Admin: Project Brief

Read this before any Masteradmin dashboard work. The per-frame checklist lives in
[masteradmin-checklist.md](masteradmin-checklist.md).

Figma file (Masteradmin dashboard page): https://www.figma.com/design/mO2UpUyeHVIuuVeQfRGEzi/Untitled--Copy-?node-id=16-665 (duplicated copy owned by the
Figma account the MCP uses). Page node 16:665.

## A. Stack and decisions

- Laravel 13 + Inertia 3 + Vue 3 (TS) + Tailwind 4 + shadcn-vue (reka-ui) + @lucide/vue + Wayfinder. Follow existing project conventions.
- Real auth via Fortify (login + 2FA). Public registration disabled; seed one admin account.
- Every other page is static: Inertia routes behind `auth` middleware, mock data from the design (a central mock data layer, e.g. resources/js/mocks/*). No real payments, transfers, bank, or messaging.
- Two languages: Arabic (default, fixed, RTL) and English (LTR) via a language switch stored in the session, flipping dir/lang on <html>. Arabic uses Arabic-Indic digits, English uses Western digits. All copy goes through translation files: Arabic copy exactly as in Figma, English written by you.
- Currency: Iraqi dinar (د.ع / IQD).

## B. Design basics

- Frames are 1440×960, radius 18px, page background #F4F5FA.
- Pull colors, typography, spacing, radii and shadows from Figma variables. Dark navy = featured KPI cards and auth panel; purple = primary buttons, active tabs, active nav; badge colors from the design (green done/active, orange pending, red late/failed, purple scheduled, etc.).

## C. App shell (all pages except auth)

- Sidebar (right in RTL, left in LTR): logo "كراجي MASTER ADMIN", groups:
    - إدارة المنصة: نظرة عامة، تحليلات المنصة، المستخدمون، الشركات والبلديات، الكراجات، محطات الوقود، الفريق والمراقبون
    - التشغيل والماليات: الإيرادات والتسويات، الاشتراكات، الفواتير، الغرامات
    - التواصل والإدارة: الدعم الفني، الإشعارات والرسائل، الأدوار والصلاحيات، سجل التدقيق
    - Bottom box: مسؤول المنصة · الصلاحية: إدارة مركزية
- Top bar: breadcrumb (الإدارة المركزية / …), search "بحث في المنصة", notifications bell, language switch.
- Standard page: title + subtitle, purple action button, filter chips/dropdowns, KPI row (first card dark navy), table card, explanation box at the bottom.

## D. Page map (63 Figma frames)

01 Auth & overview: شاشة البداية، تسجيل الدخول، التحقق الثنائي، نظرة عامة، تحليلات المنصة
02 Accounts & ops: المستخدمون، ملف المستخدم (+ tabs: السيارات، الحجوزات، الغرامات، الاشتراكات، المدفوعات)، الشركات والبلديات، الكراجات، تفاصيل الكراج (+ tabs: الدخل، المركبات الحالية، سجل المركبات السابقة، الموظفون والمراقبون، الاشتراك والفواتير)، ملف كراج الكرادة/الجادرية/الشط/النهر، إضافة كراج (+ اختيار الاشتراك، مراجعة البيانات)، الفريق والمراقبون (+ موظفو الكراج، المراقبون)، ملف عضو الفريق، محطات الوقود، تفاصيل محطة وقود، إضافة محطة وقود
03 Finance: المركز المالي، إيراد المنصة والعمولات، محفظة المنصة، دفعات المستخدمين الإلكترونية، تفاصيل دفعة المستخدم، محافظ الكراجات، كشف محفظة كراج المنصور، محفظة كراج المنصور · التحويلات، التحويلات وتسويات الملاك، تفاصيل التحويل، إنشاء تحويل مستحقات، مراجعة واعتماد تحويل، تأكيد اعتماد تحويل، اكتمل التحويل · تأكيد البنك، تعذّر التحويل · رفض البنك، الاشتراكات، إعداد الباقة، الفواتير، تفاصيل الفاتورة، الغرامات، تفاصيل المخالفة
04 Support & admin: الدعم الفني، محادثة الدعم، الإشعارات والرسائل، إنشاء رسالة، معاينة الإرسال، سجل الإرسال، الأدوار والصلاحيات، سجل التدقيق
(Layers "مساحة العمل" and "التنقل الرئيسي" inside دفعات المستخدمين are shell layers, not screens.)

## E. Not designed (render the button/tab but leave it inactive, and list it in the summary)

إضافة جهة، إضافة عضو، تعديل الكراج (may reuse the إضافة كراج form prefilled)، تعديل بيانات المحطة (may reuse the إضافة محطة form)، تعديل الفريق، تذكرة جديدة، إضافة مسؤول، tabs تعيينات المسؤولين / الأمان.

## F. Per-page workflow (every session)

1. Read this brief and docs/masteradmin-checklist.md.
2. For each frame: get_design_context + get_screenshot by node-id.
3. Build it from shared components; Arabic copy exact; mock data from the design.
4. Compare with the screenshot and fix differences.
5. Tick the frame in the checklist, commit, and give a short summary (done, new components, differences, anything inactive).

## G. Already in place (commit eadbc7a)

- Fortify registration disabled; `/register` is 404. Register page removed.
- `DatabaseSeeder` creates one verified admin from `ADMIN_NAME` / `ADMIN_EMAIL` / `ADMIN_PASSWORD`.
- Locale: `App\Http\Middleware\SetLocale` (session `locale`, default `ar`, browser language ignored),
  `PUT /locale` (`locale.update`), shared Inertia props `locale` and `dir`, `<html lang/dir>` synced on navigate.
- `resources/js/i18n/`: `ar.ts` (source of truth), `en.ts` (same keys), `useI18n()` with `t()`, `n()`
  (Arabic-Indic digits in ar) and `money()` (د.ع / IQD).
- Tests: PHP here has no SQLite driver and `garage_usr` cannot create a test DB, so PHPUnit cannot run locally.

## M. Companies & garages (prompt 04)

- `design/*.png`: frame exports supplied by the user (Figma calls exhausted). Garage photos are cropped from them into
  `resources/js/assets/garages/`; the street map is redrawn as SVG (`MapPreview`) so its label translates.
- The saved metadata dump prints rows already in reading order: do not reverse them again (filters went wrong once).
- تفاصيل الكراج exists for كراج المنصور only (`garages.show|income|vehicles|vehicles.history|staff|billing`,
  `{garage}=mansour`); the other four rows open `garages.profile` (`karrada|jadriya|shatt|nahr`).
- Design inconsistencies kept as designed: all four profiles show the same operating profile (مفتوح، ٦٠ موقفاً، علي ناصر)
  even for الشط (قيد الاعتماد) and النهر (موقوف); the list shows الكرادة 56/80 while branch cards say 80.
- Inactive: إضافة جهة (not designed), تعديل الكراج (to reuse the add-garage form in prompt 05).
- `garages.create` is a placeholder until prompt 05.

## L. Users (prompt 03)

- Figma calls: the Starter plan limit was reached; screens are built from `docs/figma/masteradmin-page-16-665.xml`
  (full layer tree of the page: texts, sizes, node ids) plus the confirmed component patterns. Read that file first.
- `users.show|vehicles|bookings|fines|subscriptions|payments` → `admin/users/Show` with a `tab` prop. Only U-10428 has
  a detailed profile (the design); other users show the header from list data and a "limited demo data" box.
- إرسال إشعار / إرسال رسالة are inactive until messaging (prompt 10). Which one is primary is inferred (both 38px, no
  border): رسالة = primary, إشعار = soft.
- `t()` replaces whole placeholder names (`:total` is no longer eaten by `:to`).

## K. Overview & analytics (prompt 02)

- Numbers: chart value labels use the locale digits (the design shows Western digits there, e.g. "1.3", "34", while the
  rest of the page is Arabic-Indic). Amounts in millions use `t('unit.millionIqd', { value })`.
- Record IDs in text (VI-00631, ST-0711…) go through `TextWithIds` (DataTable does it automatically) so they never break
  at the hyphen and stay left-to-right.
- `finance.transfers.index` exists as a placeholder so "متابعة التحويل" already links to التحويلات وتسويات الملاك.
- Content gap is 16px on all pages (the overview frame uses 13px).

## J. Responsive (rule for every page)

Figma is desktop-only (1440). At ≥ 1280px (`xl`) pages must match Figma; smaller screens adapt. Check each page at ~390,
~768 and 1440px wide, in Arabic and English, before ticking it off.

- Shell: sidebar is fixed at `lg`+; below `lg` it is a drawer opened from the top-bar menu button. Top-bar search hides
  below `md`. Content padding `p-4 sm:p-7`.
- `PageHeader` stacks title and actions below `sm`; actions wrap.
- KPI rows: `StatGrid` (1 → 2 at `sm` → 4 at `xl`). Side-by-side cards: `grid gap-3 lg:grid-cols-2` (or `xl:` for dense
  ones); multi-card rows of 3–4: `grid gap-2 sm:grid-cols-2 xl:grid-cols-4`.
- Tables: `DataTable` scrolls horizontally below its `minWidth` (default 640px); never squash columns.
- Filter bars, tabs and steppers wrap (`flex-wrap`). Forms: field pairs `grid gap-3 md:grid-cols-2`.
- Auth: brand panel only at `lg`+; form padding `p-8 lg:p-[84px]`.

## I. Auth (prompt 01)

- `/` شاشة البداية (`auth/Splash`) → `/login` → `/two-factor-challenge` → `/dashboard`. Layout: `AuthLayout` →
  `layouts/auth/AuthBrandLayout.vue` (navy brand panel + form panel); pages pass translation keys as layout props
  (`title`, `description`, `footnote`).
- Fortify 2FA is TOTP (authenticator app). The design's "code sent to your work e-mail / resend in 24s" copy is replaced by
  an authenticator-app subtitle and a "use a recovery code" link. Arabic-Indic digits are accepted in the code field.
- Self-service password reset is disabled (design: "نسيت كلمة المرور؟ تواصل مع مسؤول الصلاحيات."). Passkey sign-in and
  "remember me" are not on the login screen (not in the design); passkeys still work for password confirmation.
- `AdminSeeder` creates the admin from `config/admin.php` (`ADMIN_*` env vars, README).
- Demo login (not in the design): secondary button under the login form, only in `config('admin.demo_login_environments')`
  (local/development/dev); `POST /demo-login` signs in as the admin, skipping password and 2FA. Server messages in Arabic: `lang/ar`, `lang/ar.json`.
- Settings pages (`/settings/*`, where 2FA is enabled) are not in the design and still use the starter-kit layout.

## H. Foundation (prompt 00)

- **Tokens** (`resources/css/app.css` `@theme`): colors `ink` #181630, `ink-muted` #565672, `icon` #14211d, `canvas` #f4f5fa,
  `line` #e4e4ef, `brand` #593ad1, `brand-soft` #eeeafe, `brand-chart` #896de6, `navy` #211743, `navy-fg` #dbcfff,
  `success`/`success-soft` #196247/#e2f5e9, `warning`/`warning-soft` #874c00/#fff1d9, `danger`/`danger-soft` #982845/#fce9ef.
  Text sizes `display` 34/45, `kpi` 27/36, `logo` 25/34, `title` 19/26, `body` 16/22, `control` 15/20, `label` 14/19,
  `small` 13/18, `caption` 12/16, `tag` 10/14. Radii `frame` 18, `card` 14, `stat` 13, `info` 12, `control` 9, `chip` 8,
  `row` 7, `bar` 5. Font: Tajawal 500/700/800/900. Light theme only (the design has no dark mode).
- **Reading order**: Figma rows are left-to-right; write every row in Arabic reading order (reverse of the Figma children)
  and use logical utilities (`ps-`, `ms-`, `text-start`, `border-e`…). Bar charts stay `dir="ltr"`.
- **Layout**: pages under `resources/js/pages/admin/` get `AdminLayout` automatically. Set the breadcrumb (segments after
  "الإدارة المركزية") with `defineOptions({ layout: { breadcrumbs: ['nav.users'] } })` or `setLayoutProps(...)` for dynamic
  ones; a segment is a translation key or a `Localized` `{ ar, en }`.
- **Icons**: `AppIcon name="…"` renders the Figma SVGs in `resources/js/assets/icons` (stroke → currentColor). Download new
  icons there; don't substitute lucide.
- **Components** (`resources/js/components/admin/`): PageHeader, AdminButton (primary/secondary/soft, `inactive` for
  not-designed actions), StatCard (`dark`), StatusBadge (success/warning/danger/brand/neutral), FilterBar + FilterChip
  (`dropdown` adds ▾) + FilterSearch, SectionCard, DataTable (striped, `rowHref`, `#cell-<key>` slots, `#footer`), TabNav
  (route tabs, `inactive` items), Stepper (`tone` ink/brand), InfoBox, DetailCard (label/value rows), FormField + FormInput
    - FormSelect, BarChart, EmptyPlaceholder.
- **Routes**: `routes/admin.php`; unbuilt screens render `admin/Placeholder` with a `navKey`. Replace the placeholder route
  when building a screen. Mock data goes in `resources/js/mocks/` using `Localized` for text.
- **Shell additions not in Figma**: language switch in the top bar; the admin box opens a menu with "تسجيل الخروج".
