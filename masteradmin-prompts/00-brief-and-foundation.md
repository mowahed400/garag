# Prompt 0: Brief and Foundation

> Before running: replace `https://www.figma.com/design/mO2UpUyeHVIuuVeQfRGEzi/Untitled--Copy-?node-id=16-665` with the link to your duplicated copy of the Figma file.

```
We're building the Garajy (كراجي) MASTER ADMIN dashboard from Figma, page by page across several sessions. This session: save the brief and build the foundation only. No feature pages yet.

Figma file (Masteradmin dashboard page): https://www.figma.com/design/mO2UpUyeHVIuuVeQfRGEzi/Untitled--Copy-?node-id=16-665

## 1. Save the brief
Create docs/masteradmin-brief.md with everything below (sections A–F), and add one line to CLAUDE.md: "For any Masteradmin dashboard work, read docs/masteradmin-brief.md first."

### A. Stack and decisions
- Laravel 13 + Inertia 3 + Vue 3 (TS) + Tailwind 4 + shadcn-vue (reka-ui) + @lucide/vue + Wayfinder. Follow existing project conventions.
- Real auth via Fortify (login + 2FA). Public registration disabled; seed one admin account.
- Every other page is static: Inertia routes behind `auth` middleware, mock data from the design (a central mock data layer, e.g. resources/js/mocks/*). No real payments, transfers, bank, or messaging.
- Two languages: Arabic (default, fixed, RTL) and English (LTR) via a language switch stored in the session, flipping dir/lang on <html>. Arabic uses Arabic-Indic digits, English uses Western digits. All copy goes through translation files: Arabic copy exactly as in Figma, English written by you.
- Currency: Iraqi dinar (د.ع / IQD).

### B. Design basics
- Frames are 1440×960, radius 18px, page background #F4F5FA.
- Pull colors, typography, spacing, radii and shadows from Figma variables. Dark navy = featured KPI cards and auth panel; purple = primary buttons, active tabs, active nav; badge colors from the design (green done/active, orange pending, red late/failed, purple scheduled, etc.).

### C. App shell (all pages except auth)
- Sidebar (right in RTL, left in LTR): logo "كراجي MASTER ADMIN", groups:
  - إدارة المنصة: نظرة عامة، تحليلات المنصة، المستخدمون، الشركات والبلديات، الكراجات، محطات الوقود، الفريق والمراقبون
  - التشغيل والماليات: الإيرادات والتسويات، الاشتراكات، الفواتير، الغرامات
  - التواصل والإدارة: الدعم الفني، الإشعارات والرسائل، الأدوار والصلاحيات، سجل التدقيق
  - Bottom box: مسؤول المنصة · الصلاحية: إدارة مركزية
- Top bar: breadcrumb (الإدارة المركزية / …), search "بحث في المنصة", notifications bell, language switch.
- Standard page: title + subtitle, purple action button, filter chips/dropdowns, KPI row (first card dark navy), table card, explanation box at the bottom.

### D. Page map (63 Figma frames)
01 Auth & overview: شاشة البداية، تسجيل الدخول، التحقق الثنائي، نظرة عامة، تحليلات المنصة
02 Accounts & ops: المستخدمون، ملف المستخدم (+ tabs: السيارات، الحجوزات، الغرامات، الاشتراكات، المدفوعات)، الشركات والبلديات، الكراجات، تفاصيل الكراج (+ tabs: الدخل، المركبات الحالية، سجل المركبات السابقة، الموظفون والمراقبون، الاشتراك والفواتير)، ملف كراج الكرادة/الجادرية/الشط/النهر، إضافة كراج (+ اختيار الاشتراك، مراجعة البيانات)، الفريق والمراقبون (+ موظفو الكراج، المراقبون)، ملف عضو الفريق، محطات الوقود، تفاصيل محطة وقود، إضافة محطة وقود
03 Finance: المركز المالي، إيراد المنصة والعمولات، محفظة المنصة، دفعات المستخدمين الإلكترونية، تفاصيل دفعة المستخدم، محافظ الكراجات، كشف محفظة كراج المنصور، محفظة كراج المنصور · التحويلات، التحويلات وتسويات الملاك، تفاصيل التحويل، إنشاء تحويل مستحقات، مراجعة واعتماد تحويل، تأكيد اعتماد تحويل، اكتمل التحويل · تأكيد البنك، تعذّر التحويل · رفض البنك، الاشتراكات، إعداد الباقة، الفواتير، تفاصيل الفاتورة، الغرامات، تفاصيل المخالفة
04 Support & admin: الدعم الفني، محادثة الدعم، الإشعارات والرسائل، إنشاء رسالة، معاينة الإرسال، سجل الإرسال، الأدوار والصلاحيات، سجل التدقيق
(Layers "مساحة العمل" and "التنقل الرئيسي" inside دفعات المستخدمين are shell layers, not screens.)

### E. Not designed (render the button/tab but leave it inactive, and list it in the summary)
إضافة جهة، إضافة عضو، تعديل الكراج (may reuse the إضافة كراج form prefilled)، تعديل بيانات المحطة (may reuse the إضافة محطة form)، تعديل الفريق، تذكرة جديدة، إضافة مسؤول، tabs تعيينات المسؤولين / الأمان.

### F. Per-page workflow (every session)
1. Read this brief and docs/masteradmin-checklist.md.
2. For each frame: get_design_context + get_screenshot by node-id.
3. Build it from shared components; Arabic copy exact; mock data from the design.
4. Compare with the screenshot and fix differences.
5. Tick the frame in the checklist, commit, and give a short summary (done, new components, differences, anything inactive).

## 2. Checklist
Use the Figma MCP to list all 63 frames with node-ids. Create docs/masteradmin-checklist.md as a table: frame name → node-id → route name → status. Tell me about any frame missing from or extra to section D.

## 3. Foundation
- Design tokens in Tailwind 4 theme from Figma variables.
- i18n setup (ar default + en), RTL/LTR switching, digit formatting and IQD money formatter helpers.
- AdminLayout: sidebar + top bar exactly as designed, with all nav items wired to named routes (placeholder pages are fine for now).
- Shared components: StatCard (default + dark), DataTable, StatusBadge, FilterBar (chips + dropdowns + search), PageHeader, TabNav (route-based tabs), Stepper, InfoBox, ProfileHeader, FormField set, simple BarChart, EmptyPlaceholder.
- Export icons/logo from Figma; for generic icons use lucide only if visually identical.
Commit when done and summarize.
```
