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

إضافة جهة، تذكرة جديدة، إضافة مسؤول، tabs تعيينات المسؤولين / الأمان.
(تعديل الكراج was on this list; since prompt 05 it opens the إضافة كراج wizard prefilled, see N. تعديل بيانات المحطة
is live since prompt 06 and reuses the إضافة محطة وقود form; إضافة عضو and تعديل التعيين (the prompt's "تعديل الفريق")
were built on request without a Figma frame, see O.)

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

## S. Website setup (not in Figma)

- `/website/*` manages the public website with real data, unlike the mock screens. See "Dynamic content" in
  [website-checklist.md](website-checklist.md).

## R. Remaining operations and final QA (prompts 09–12)

- All 63 designed frames are implemented. The users directory was already built; its stale checklist status is fixed.
  Admin splash is `/admin` (`admin.splash`); `/` is the public website. Full results and limitations are recorded in
  [masteradmin-qa.md](masteradmin-qa.md). Earlier milestone notes below describe their state at the time.
- Added standalone subscriptions, plan configuration, invoices and invoice details, fines and violation details,
  support inbox and conversation, communication center, message creation/preview/log, roles and audit log.
  These use `mocks/operations.ts`, `i18n/operations/`, `i18n/workflows/`, and `admin/operations/*`.
  Existing finance blocks render tables/details without adding the finance tab bar to standalone sections.
- Plans: Basic, Professional and Enterprise cards and agreement rows open their form; Create plan starts empty.
  Price/capacity validation accepts Arabic and Western digits; commission supports up to two decimals from 0–100%.
  A 10,000 IQD payment preview updates immediately. Save draft and Publish store a local simulation per plan in
  sessionStorage, with clear demo toasts. Only Professional has a designed garage limit (3); other limits start empty.
  Static subscription cards and historical agreements retain the design snapshot.
- Invoice INV-02541 and violation VI-00631 are the only designed detail records. Their existing garage/user rows now
  link to those details. Unknown record URLs return 404. Invoice/fine/support search inputs filter local rows;
  the dropdown filter chips retain the project's static behavior.
- Support SUP-0184 accepts plain-text replies into a local thread and can be closed locally. Reply text is escaped,
  empty replies are rejected, closure disables replying, and the conversation survives refresh in sessionStorage.
  The historical inbox remains the design snapshot. Receipt attachment is inactive because no receipt file is provided.
- Messaging: the form starts with the design's maintenance example, validates required content/channels and calendar
  values, preserves drafts, and previews exactly what was entered. Confirmation appends one simulated log entry per
  request, preventing duplicate confirmation, with no real messaging. The fixed May 2025 schedule is intentionally
  allowed for this historical demonstration. Only Baghdad staff has a supplied recipient estimate (86); other audience
  selections show an unknown estimate instead of inventing a count. Entered text is not translated by the UI switch.
- Roles and audit are read-only mock screens. Administrator assignments, Security and Add administrator remain inactive.
  The account-protection note reproduces the design, not a new enforcement mechanism; existing Fortify behavior is unchanged.
- Final QA fixed duplicated breadcrumbs, clarified price/percentage units, marked previously inert export controls
  inactive, and converted legacy code comments to English so the whole-tree comment check now passes.
- Validation: lint/format, TypeScript, production build, PHP style, comment check, 11 frontend tests, and 68 PHP tests
  (61 passed, seven intentionally skipped for disabled registration/password reset). SQLite was loaded from an isolated
  temporary package for PHP tests; the system PHP configuration was not modified. A pre-existing demo-login test now
  supplies matching CSRF/session tokens when it switches the app environment to local.
- Browser QA: 372 views covering 62 frames at 1440/768/390 in Arabic and English, no page overflow or JS errors; the
  remaining two-factor frame is covered by PHP authentication tests. All 75 discovered internal destinations resolve;
  clicked all 15 sidebar destinations and 27 tab links, checked the mobile drawer, and exercised both old and new flows.
  Ten pages were compared with supplied PNGs. New screens were checked against saved Figma structure/text because no
  connected Figma tools or PNGs for those screens were available. Small typography/spacing differences remain documented.

## Q. Transfers (prompt 08)

- Completed the transfer directory, ST-0708 detail, and five ST-0712 flow screens using the saved Figma layer tree.
  No connected Figma tools or transfer PNG exports were available; exact screenshot comparison remains pending.
- Historical directory/detail data lives in `mocks/transfers.ts`, rendered through the existing finance components.
  The five flow stages share `admin/finance/TransferFlow`, with Arabic/English copy in `i18n/transfers/`.
- Frontend-only session state: amount, source, beneficiary, reason and stage survive refresh in sessionStorage.
  Both digit systems are accepted; amounts must be whole IQD from 1 through 620,000. Review does not reserve funds;
  approval reserves them; bank success deducts once; bank rejection releases the reservation. Retry requires approval
  again. Direct links to another stage return to the saved stage. Finish resets the simulation.
- The simulation is separate from the historical May 24–25 wallet snapshots. Only Mansour and ST-0712 have a designed
  flow; only ST-0708 has historical details. Unsupported record URLs return 404. Export and settlement-download
  actions remain inactive; filters remain static. There are no bank calls or transfer mutation endpoints.
- Shared Stepper accepts optional numbering for the design's bank outcome step 4; FinanceTabs highlights Transfers
  and links to Mansour history inside the flow. Existing owner-transfer actions now open the creation screen.
- Validation: production build, TypeScript, lint/format, route style, and seven transfer logic tests passed.
  `npm run test:frontend` runs those tests on Node 22.6+. Browser checks passed all seven screens at 1440/768/390 in
  Arabic/English (42 views), with no overflow or JavaScript errors. Checked validation, editing, refresh, failure/retry,
  success, finish, deep-link guards, guest redirects and invalid-ID 404s. Desktop screenshots were visually reviewed.
  PHP tests remain blocked by missing `pdo_sqlite` (61 database errors; three tests pass).

## P. Finance, wallets and payments (prompt 07)

- Eight screens implemented from the saved Figma layer tree: financial center, revenue, platform wallet,
  user payments, PAY-07942 details, garage wallet directory, Mansour statement, and Mansour transfers.
  No connected Figma tools or finance PNG exports were available; exact screenshot comparison remains pending.
- `admin/finance/Index` uses typed `mocks/finance.ts` screen data, `FinanceTabs`, and `FinanceBlock`
  (tables, detail cards, grouped cards, the booking flow and explanatory notes). Copy is in
  `i18n/finance/ar.ts` and `en.ts`, merged into the existing dictionary. Amounts and times use existing locale formatters.
- The overview revenue KPI opens `/finance/revenue`. PAY-07942 rows open its payment details, whose primary
  action opens the Mansour wallet. Only PAY-07942 and Mansour have designed detail data; other payment and
  garage rows remain unlinked, and unsupported detail URLs return 404.
- The Transfers tab inside the Mansour wallet opens its transfer history. Global Transfers, transfer rows,
  and Request owner transfer open the existing transfer placeholder until prompt 08. Subscriptions opens
  the existing standalone placeholder until prompt 09.
- Inactive: export buttons and View receipt (no export/receipt behavior specified). Filters remain static,
  matching the other mock dashboard pages. No real finance operations or server-side mutations were added.
- Preserved the distinct snapshots: the wallet statement closes on May 24 with 620,000 IQD available;
  the transfer history includes the May 25 reservation of 100,000 IQD for ST-0712.
- Validation: production build, TypeScript, repository lint/format, PHP route style, and patch whitespace passed.
  Browser checks covered all eight pages at 1440/768/390 in Arabic and English (48 views), guest redirects,
  payment-to-wallet navigation, finance tabs, placeholders, and invalid-record 404s; no page overflow or JS errors.
  Desktop screenshots were reviewed against the layer structure; existing shared spacing makes the overview
  about 24px taller than its Figma frame. PHPUnit remains blocked by missing `pdo_sqlite`. The whole-tree Arabic
  comment check reports pre-existing comments; the staged change check passes.

## O. Team and fuel stations (prompt 06)

- Built from `design/الفريق والمراقبون*.png`, `ملف عضو الفريق.png`, `محطات الوقود.png`, `تفاصيل محطة وقود.png`,
  `إضافة محطة وقود.png` plus the layer dump; checked with full-page screenshots at 1440/768/390, ar and en.
- Team: `team.index|staff|supervisors` → `admin/team/Index` with `tab` (`all|staff|supervisors`); rows open
  `team.show` (`/team/{member}`, ids like IN-032). Only حسن جاسم (IN-032) has a designed profile; other members show
  their header from the list plus a "limited demo data" box (as for users). Unknown ids matching the pattern show a
  "not found" placeholder.
- إضافة عضو / تعديل التعيين (not in Figma, built on the user's request): `team.create` → `admin/team/Form` (`/team/create`,
  `?member=<id>` = edit, prefilled from the list; unknown id → 404). Same patterns as إضافة محطة وقود: two cards
  (بيانات العضو: name, ID read-only, mobile, governorate, account status · الدور والتعيين: role radios موظف/مدير/مراقب,
  then الكراج select for staff or مسار الجولة + النطاق for supervisors, shift start/end). Required: name, governorate,
  role, garage or route, valid shift ending after it starts; mobile optional but must be 07xxxxxxxxx. Saving = toast.
  All copy is ours (ar + en).
- Title: the Figma layer reads "دليل البانزيخانات" (no ن after ي), not "البانزينخانات" as in the prompt; the Figma
  spelling is kept, also in "اسم البانزيخانة". Nav/breadcrumb stay "محطات الوقود".
- Fuel: `fuel-stations.show` for `mansour|shatt|mosul`; `fuel-stations.create` is إضافة محطة وقود, and with
  `?station=<slug>` it is تعديل بيانات المحطة (prefilled, own title/subtitle written by us; unknown slug → 404).
  "Open now" and the KPIs are computed against the design's fixed preview moment (السبت ١٠:٣٠, توقيت بغداد).
- Form (front-end only): a new station starts empty (like the garage wizard). Required: name, governorate, area,
  address, at least one fuel, and for each "يعمل" day valid HH:MM times. Each day's التشغيل is يعمل / ٢٤ ساعة / مغلق;
  the last two disable that day's times. Save shows an error toast + focuses the first invalid field, or a success toast.
- Spacing differs per table in the design, so DataTable has variants: default (5px gaps), `largeHeader` (tab tables:
  44px header with 16px labels, 8px gaps), `roomy` (fuel directory: 34px header, 48px rows, 7px gaps), `compact`
  (weekly hours: 32px header, 36px rows, 4px gaps). SectionCard gained `snug` (4px gaps) and `largeSubtitle`.
- Other component additions: StatCard `soft` + `large` (tab summary cards), StatGrid `columns` (3 or 4), FormInput /
  FormSelect `compact` (30px), ChoiceOption `highlight` (off for the fuel checkboxes), `time()` in `useI18n`.
- Known difference: إضافة محطة وقود is ~24px taller than the 960 frame because the content gap is 16px (this frame uses
  13px; see K).

## N. Add / edit garage wizard (prompt 05)

- Frames 23:1522 → 25:2176 → 25:2361, built from `design/إضافة كراج*.png` (exported by the user) plus the layer dump.
  All colours are existing tokens; nothing had to be inferred: option rows `canvas`, selected row / selected plan card
  `brand-soft` (no border), unselected plan card white with `line` border, review tiles `canvas`, status box = InfoBox.
- Routes: `garages.create|create.plan|create.review` → `admin/garages/Create` with `step` (`details|plan|review`) and
  `garage` (the `?garage=` query; unknown slug → 404). Step bodies: `components/admin/garage-wizard/*Step.vue`.
- State: `composables/useGarageWizard.ts`, front-end only, one draft per wizard (`garage-wizard:new` or
  `garage-wizard:<slug>`) in sessionStorage, so a refresh keeps it and the new-garage draft never mixes with an edit.
  Numbers are stored with Western digits and shown with the locale's (typing ٩٠ or 90 both work).
- A new garage starts empty (the design shows sample data for كراج الشط; the click-through test types it in). Defaults:
  الحالة الأولية قيد الاعتماد, عقد = رفع عقد PDF, باقة أساسي شهري. Selects show "اختر…" until chosen (not in Figma).
- Validation on "متابعة إلى الاشتراك": the * fields (name, owner, address, governorate, spots, site type) are required;
  spots/floors must be whole numbers > 0. Errors under each field (ar/en), an error toast, focus on the first invalid
  field; errors clear as fields are fixed. Steps 2–3 have no required input (a plan is always selected).
- Plan cards and the "نوع الاشتراك" select are the same value; السعر الشهري / عمولة كل دفعة are read-only and follow the
  plan (`planDetails` in `mocks/companies.ts`). "سنوي" in دورة الفوترة is an added option (Figma shows only شهري).
- حفظ مسودة and إرسال للمراجعة only show a success toast (Toaster is now mounted in AdminLayout). Stepper steps are not
  links. "اختيار ملف PDF" opens a file picker and keeps only the file name; the picker row shows only while "رفع عقد PDF"
  is selected.
- تعديل الكراج (تفاصيل الكراج + the four profiles) → `/garages/create?garage=<slug>`: title and breadcrumb "تعديل الكراج",
  subtitle written by us. Prefill (`garageWizardSeeds` in `mocks/garages.ts`) comes from each garage's screens: owner,
  capacity, plan, status from the directory; address, floors, manager, equipment from the profile. Inferred: نوع الموقع
  (municipality-owned النهر = موقف شارع تابع للبلدية, others كراج خاص), حراس أمن = no.
  Text fields keep the language the edit was opened in.
- Review: the design has no row for the contract choice, so none is shown. Selected equipment reads "محدد في الطلب"
  (only "غير محدد في الطلب" is in Figma). Floors use Arabic counting (طابق واحد / طابقان / ٣ طوابق / ١١ طابقاً).
- Also fixed while checking this screen: PageHeader title line-height at ≥ sm is 45px (it was stuck at 38px, so headers
  were 63px tall instead of 70), and `<html lang/dir>` now updates right after the language switch (the PUT fires
  `success`, not `navigate`; English used to stay RTL until a reload).
- Known small difference: ▾ ○ ◉ are not in Tajawal, so the browser's fallback font draws them slightly larger than Figma.

## M. Companies & garages (prompt 04)

- `design/*.png`: frame exports supplied by the user (Figma calls exhausted). Garage photos are cropped from them into
  `resources/js/assets/garages/`; the street map is redrawn as SVG (`MapPreview`) so its label translates.
- Reading order: the saved dump lists children in Figma order, left to right (e.g. in 23:1522 الجهة المالكة is at
  x=0 and اسم الكراج at x=560; the stepper is listed ٣ → ٢ → ١). Check the `x` values and reverse each row exactly
  once. (This line used to say the dump was already in reading order; that was wrong.)
- تفاصيل الكراج exists for كراج المنصور only (`garages.show|income|vehicles|vehicles.history|staff|billing`,
  `{garage}=mansour`); the other four rows open `garages.profile` (`karrada|jadriya|shatt|nahr`).
- Design inconsistencies kept as designed: all four profiles show the same operating profile (مفتوح، ٦٠ موقفاً، علي ناصر)
  even for الشط (قيد الاعتماد) and النهر (موقوف); the list shows الكرادة 56/80 while branch cards say 80.
- Inactive: إضافة جهة (not designed). تعديل الكراج is live since prompt 05 (N).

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
  (route tabs, `inactive` items), Stepper (`tone` ink/brand), InfoBox (`compact` ink body, `small`
  messages/roles/audit), DetailCard (label/value rows, `valueStyle` per area), FormField + FormInput
    - FormSelect, BarChart, EmptyPlaceholder.
- **Added in prompt 05**: ChoiceOption (radio/checkbox option row, `compact` 30px rows), FormSelect `placeholder` and the
  design's inline "value ▾" (a transparent native `<select>` sits over the label), SectionCard `tight` (6px gap, 14px
  vertical padding), FormInput/FormSelect red border when `aria-invalid`.
- `cn()` (`lib/utils.ts`) knows the custom type scale: tailwind-merge used to read `text-control` as a colour and drop it
  next to `text-white`, so every AdminButton was 16/24px and 42px tall instead of 15/20px and 38px.
- **Routes**: `routes/admin.php`; unbuilt screens render `admin/Placeholder` with a `navKey`. Replace the placeholder route
  when building a screen. Mock data goes in `resources/js/mocks/` using `Localized` for text.
- **Shell additions not in Figma**: language switch in the top bar; the admin box opens a menu with "تسجيل الخروج".
