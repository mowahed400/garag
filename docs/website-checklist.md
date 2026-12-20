# مَوقِف public website: checklist

Figma page "Website" (node 11:630) in the same file as the Master Admin:
https://www.figma.com/design/mO2UpUyeHVIuuVeQfRGEzi/Untitled--Copy-?node-id=11-630

Static pages (no backend) under `resources/js/pages/site/`, wrapped automatically in `layouts/SiteLayout.vue`
(header, footer, floating assistant). Arabic (RTL) default, English via the same session locale switch as the admin.

## Frames

| Frame                            | Node   | URL                 | Route name             | Status |
| -------------------------------- | ------ | ------------------- | ---------------------- | ------ |
| الموقع العام (home)              | 12:42  | `/`                 | `home`                 | done   |
| استكشف المواقع · بغداد           | 13:2   | `/explore/baghdad`  | `site.explore`         | done   |
| استكشف المواقع · البصرة          | 13:86  | `/explore/basra`    | `site.explore`         | done   |
| المحافظات                         | 13:44  | `/governorates`     | `site.governorates`    | done   |
| الخدمات                           | 13:128 | `/services`         | `site.services`        | done   |
| ليش كراجي؟                        | 13:170 | `/why-garajy`       | `site.why`             | done   |
| تحميل التطبيقات                   | 14:304 | `/apps`             | `site.apps`            | done   |
| سياسة الخصوصية                    | 12:57  | `/privacy`          | `site.privacy`         | done   |
| شروط الاستخدام                    | 12:60  | `/terms`            | `site.terms`           | done   |
| التسجيل (garage sign-up)          | 12:51  | `/garage/register`  | `site.garage.register` | done   |
| دخول الكراج                       | 12:54  | `/garage/login`     | `site.garage.login`    | done   |
| مساعد المحادثة (assistant panel) | 13:443 | every page (widget) | n/a                    | done   |

`/explore` redirects to `/explore/baghdad`; other governorates are 404. The admin splash (شاشة البداية) moved from `/`
to `/admin` (`admin.splash`).

## Code map

- Copy: `resources/js/i18n/site/{ar,en}.ts` (merged into `useI18n()`; keys `site.*`). Content: `resources/js/mocks/site.ts`.
- Components: `resources/js/components/site/` (SiteHeader, SiteFooter, SiteButton, SitePill, SiteCard, IconTile,
  SectionHeading, PageIntro, ServiceCard, FeatureCard, GarageRow, MapIllustration, AppCard, PortalAside, LegalArticle,
  SiteField/SiteInput/SiteSelect, AssistantWidget, LocaleSwitch, SiteIcon, SiteLogo). Nav links: `navigation/site.ts`.
- State (Pinia, `resources/js/stores/`): `siteUi` (mobile menu), `assistant` (chat panel + conversation, kept across
  page visits), `explore` (garage selected on the map/list).
- Forms: `composables/useDemoForm.ts` validates in the browser only (Iraqi mobile `07…`, Arabic-Indic digits accepted).
- Tokens: `site-*` colors/text/radii and the `site-container` utility in `resources/css/app.css`.
- Responsive: header collapses to a drawer below `xl`; grids stack below `md`/`lg`; checked at 390 / 768 / 1440 in ar
  and en.

## Differences from Figma

Design context was only partly fetched (Figma MCP Starter-plan call limit); the rest was built from the layer tree
(sizes, positions, texts) and the home frame render.

- **Icons**: only car / bolt / fuel are Figma exports (`assets/icons/site`). pin, arrow, download, plus, receipt, qr,
  lock, sign, store, chart, clock, close, chat, send use the closest lucide icons. Re-export them from Figma when
  possible.
- **Map**: the map artwork (12:89, 13:247) is redrawn as SVG in `MapIllustration`; markers come from the mocks and are
  clickable on explore.
- **Texts cut off in the layer tree, completed here** (please confirm the Arabic): hero body (12:116), owners body
  (12:289), privacy bodies (14:517, 14:519, 14:523), terms bodies (14:530, 14:532, 14:534, 14:536), governorates subtitle
  (13:326), services subtitle (13:363), garages detail (13:393), site-vs-app body (13:400), why subtitle (13:403), Basra
  empty body (13:318). The apps page subtitle layer is named "مقدّمة التطبيقات" (a layer name, not copy); the home
  subtitle "اختَر التطبيق المناسب إلك." is used instead.
- **Colors** not in the fetched code (hero/footer navy, map tones, owner band, app card tints) were sampled from the
  render.

## Not in the design (added)

- Language switch (header, drawer, footer on mobile), mobile menu drawer.
- Form validation messages and demo confirmations; نسيت كلمة المرور؟ and the store buttons are inactive.
- Assistant answers for the three topics and a fixed reply to typed questions (nothing is sent).
