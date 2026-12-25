# مَوقِف public website: checklist

Figma page "Website" (node 11:630) in the same file as the Master Admin:
https://www.figma.com/design/mO2UpUyeHVIuuVeQfRGEzi/Untitled--Copy-?node-id=11-630

Pages under `resources/js/pages/site/`, wrapped automatically in `layouts/SiteLayout.vue` (header, footer, floating
assistant). Texts, lists and languages come from the database and are managed in the dashboard (see "Dynamic content").
Iraqi Arabic is the default; Egyptian Arabic and English ship with it. Garage login is still front-end only.

## Frames

| Frame                            | Node   | URL                 | Route name             | Status |
| -------------------------------- | ------ | ------------------- | ---------------------- | ------ |
| الموقع العام (home)              | 12:42  | `/`                 | `home`                 | done   |
| استكشف المواقع · بغداد           | 13:2   | `/explore/baghdad`  | `site.explore`         | done   |
| استكشف المواقع · البصرة          | 13:86  | `/explore/basra`    | `site.explore`         | done   |
| المحافظات                        | 13:44  | `/governorates`     | `site.governorates`    | done   |
| الخدمات                          | 13:128 | `/services`         | `site.services`        | done   |
| ليش كراجي؟                       | 13:170 | `/why-garajy`       | `site.why`             | done   |
| تحميل التطبيقات                  | 14:304 | `/apps`             | `site.apps`            | done   |
| سياسة الخصوصية                   | 12:57  | `/privacy`          | `site.privacy`         | done   |
| شروط الاستخدام                    | 12:60  | `/terms`            | `site.terms`           | done   |
| التسجيل (garage sign-up)         | 12:51  | `/garage/register`  | `site.garage.register` | done   |
| دخول الكراج                      | 12:54  | `/garage/login`     | `site.garage.login`    | done   |
| مساعد المحادثة (assistant panel) | 13:443 | every page (widget) | n/a                    | done   |

`/explore` redirects to the first listed governorate with garages; governorates not in the directory are 404. The admin splash (شاشة البداية) moved from `/`
to `/admin` (`admin.splash`).

## Dynamic content

- **Setup**: `php artisan migrate && php artisan db:seed --class=SiteSeeder`. The seeder only fills empty tables, so it
  never overwrites dashboard edits. First content: `database/seeders/data/site.json`.
- **Dashboard**: "Website setup" (`/website/*`, `routes/website.php`, `Http/Controllers/Website/`, pages in
  `pages/admin/website/`), not in the Figma design. Tabs: texts, content, languages, sign-up requests.
- **Languages and dialects** (`site_locales`): each dialect is a locale (`ar` = Iraqi, `ar-EG` = Egyptian, `en`) with an
  optional fallback. A missing text is looked up in the locale, its fallbacks, then the default locale
  (`App\Site\SiteLocales::chain`). New ones are added in the dashboard, no code needed.
- **Interface texts**: `resources/site-copy/<locale>.json` ships the wording (`ar.json` has every key and types `t()`;
  `ar-EG.json` only has what differs). Dashboard edits are stored in `site_texts` and win. A new key goes in `ar.json`
  and `en.json`. Plurals: `key.one|two|few|other`, read with `tn('key', count)`.
- **Lists**: `governorates`, `garages`, and `site_blocks` (services, trust points, Garajy features, owner steps, apps,
  privacy, terms, assistant topics). Fields per type are defined once in `App\Site\ContentTypes`; the form, validation
  and storage follow. Labels: `i18n/website/{ar,en}.ts`.
- **Visitor's locale**: session `site_locale`, separate from the dashboard's `locale`. `?lang=ar-EG` on any page opens it in
  that locale; hidden locales can be previewed this way by a signed-in admin only.
- **Sign-up requests**: `POST /garage/register` → `garage_applications` (password hashed). The status is for follow-up only;
  approving creates no account or garage.

## Code map

- Texts: `useSiteI18n()` (`i18n/site.ts`), not the dashboard's `useI18n()`. Data types: `types/site.ts`.
- Components: `resources/js/components/site/` (SiteHeader, SiteFooter, SiteButton, SitePill, SiteCard, IconTile,
  SectionHeading, PageIntro, ServiceCard, FeatureCard, GarageRow, MapIllustration, AppCard, PortalAside, LegalArticle,
  SiteField/SiteInput/SiteSelect, AssistantWidget, LocaleSwitch, SiteIcon, SiteLogo). Nav links: `navigation/site.ts`.
- State (Pinia, `resources/js/stores/`): `siteUi` (mobile menu), `assistant` (chat panel + conversation, kept across
  page visits), `explore` (garage selected on the map/list).
- Forms: sign-up is validated by the server, with messages in the visitor's dialect. Login uses `composables/useDemoForm.ts`
  (browser only). Iraqi mobile `07…`; Arabic-Indic digits accepted.
- Tokens: `site-*` colors/text/radii and the `site-container` utility in `resources/css/app.css`.
- Responsive: header collapses to a drawer below `xl`; grids stack below `md`/`lg`; checked at 390 / 768 / 1440 in ar
  and en.

## Differences from Figma

Every page was compared side by side with its Figma frame at 1440px on December 24, 2026. Texts, icons, colors and sizes
come from the Figma layers.

- **Icons**: all are Figma exports (`assets/icons/site`); only `menu` and `globe` (not in the design) use lucide.
- **Map**: the map artwork (12:89, 13:247) is a raster image with baked-in Arabic labels. It is redrawn as SVG in
  `MapIllustration` so labels translate and markers stay clickable; the street layout differs from the picture.
- **Select fields**: the arrow sits at the end of the field, not right after the text.
- Short pages stretch to the window height, so the footer sits lower than in the frame.

## Not in the design (added)

- Language and dialect menu (header, drawer, footer on mobile), mobile menu drawer.
- Form validation messages; نسيت كلمة المرور؟ is inactive, and store buttons are until their link is set in the dashboard.
- Assistant answers for the three topics and a fixed reply to typed questions (nothing is sent).
