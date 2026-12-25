# Masteradmin final review

Reviewed on December 24, 2026. All **63 designed frames** in the checklist are implemented, including the previously
unfinished subscriptions, billing, support, messaging, roles and audit sections. The extra team form and edit flows
remain available. Admin entry is `/admin`; `/` is the public Mawqif website.

## Verified

| Check                                  | Result                                                                        |
| -------------------------------------- | ----------------------------------------------------------------------------- |
| Production build and TypeScript        | Passed                                                                        |
| Repository formatting and lint         | Passed, no warnings                                                           |
| PHP style and patch whitespace         | Passed                                                                        |
| English-only code comments, whole tree | Passed                                                                        |
| Frontend logic tests                   | 11 passed                                                                     |
| PHP suite                              | 68 tests: 61 passed, seven intentionally skipped                              |
| Responsive browser sweep               | 438 views: 73 website/admin routes × Arabic/English × 1440/768/390            |
| Two-factor frame                       | Covered by PHP render/authentication tests; not included in the browser sweep |
| Internal destinations                  | 75 resolved without HTTP errors                                               |
| Click navigation                       | 15 sidebar destinations, 27 tabs, mobile drawer                               |
| Browser errors / page overflow         | None in the tested views                                                      |

The PHP runtime lacks SQLite by default. For this run, official `php8.4-sqlite3` package modules were extracted under
`/tmp/garage-php-test/` and loaded only into the test process:

```bash
php \
  -d extension=/tmp/garage-php-test/extracted/usr/lib/php/20240924/pdo_sqlite.so \
  -d extension=/tmp/garage-php-test/extracted/usr/lib/php/20240924/sqlite3.so \
  vendor/bin/phpunit
```

No system PHP configuration was changed. Future standard `php artisan test` runs still require SQLite support.
The seven skipped cases are starter-kit registration/password-reset tests for intentionally disabled features.
The demo-login test now sends matching CSRF/session tokens when running in the local environment.

## Interaction coverage

- Transfer amount validation, Arabic/Western digits, editing, refresh, approval, bank rejection, retry, success,
  finishing, direct-link stage guards, and invalid-record responses.
- Plan creation/editing, required-field validation, commission calculation, localized numeric input, local draft
  recovery, and simulated publication.
- Invoice lookup, invoice/fine row navigation, unsupported IDs, and authenticated access.
- Support empty-reply validation, local reply append, refresh recovery, and closing a conversation.
- Message required-field validation, calendar validation, preview, edit, refresh, simulated scheduling, local log
  entries and protection against duplicate confirmation. Message bodies are rendered as text, not HTML.
- Existing garage wizard, team assignment edit and fuel-station edit flows.
- Server tests confirm there are no mutation endpoints for these new demo forms.

## Visual comparison

Compared desktop renders against the supplied PNGs for ten screens: Mansour garage details, Karrada/Jadriya/Shatt/Nahr
profiles, team directory, garage staff, supervisors, team member profile, and fuel-station details. Section order,
photos, maps, data, navigation, card layout and table layout match the supplied structure. Browser typography and
some vertical spacing differ slightly; the Mansour detail page is about 35px taller than its 960px reference.

### Figma comparison (second pass, December 24, 2026)

Compared side by side with live Figma previews: 59 of the 63 frames. The remaining four
are the two-factor page and the Jadriya, Shatt and Nahr profiles (same template as Karrada, compared earlier with PNGs). Badge texts and colors were compared by script on 35 frames and match. Fixed in this pass:

- **Arabic font**: only the latin subset of Tajawal was bundled, so Arabic fell back to a system font. `vite.config.ts`
  now requests the `arabic` subset too.
- Breadcrumbs, primary/soft header actions, bottom button alignment, card order and value text sizes.
- Garage income/vehicles/staff/billing tabs: soft summary cards, large table headers, estimated commission amount.
- Transfer outcome boxes: green when completed, red when failed.
- Badge tones: in progress (brand), cancelled (danger), draft (warning), awaiting payment on garage vehicles (brand).

Kept on purpose: the message form has separate channel checkboxes and a date field (Figma shows one combined select);
the plan form has an extra Back button; the delivery log keeps its tabs; chart values use Arabic digits.

The Figma file also has a page for the garage owner dashboard (11:631, 82 frames). It is not implemented here.

English translation, language controls, mobile
layouts, inline validation, unit labels and local-demo feedback extend the desktop Arabic design.

The design's historical snapshots are preserved, including the 350,000 IQD municipal invoice versus the 3,500,000 IQD
annual subscription agreement. They are separate mock records, not computed live balances. Garage maps are illustrative.

## Deliberately inactive controls

| Area                | Controls / limitation                                                                                   |
| ------------------- | ------------------------------------------------------------------------------------------------------- |
| Companies           | Add organization: no designed flow                                                                      |
| Support             | New ticket; Attach receipt: no designed creation flow or provided receipt file                          |
| Roles               | Add administrator; Administrator assignments and Security tabs                                          |
| Users               | Individual notification/message actions: the supplied message flow is for bulk audiences                |
| Reports and finance | Exports, receipt view, settlement download and PDF/ticket downloads: no export or receipt files defined |
| Invoice details     | Email a copy: no real email integration                                                                 |
| Violation details   | Payment reminder and status-history actions: no provided flows                                          |
| Filters and shell   | Dropdown filter chips, global search and notification bell retain the existing static design behavior   |

Invoice, fine and support table searches now filter local rows. Other existing list filters retain their documented
mock behavior. Rows without designed detail records stay unlinked; arbitrary detail IDs return 404 or the previously
documented limited-data view. The unused generic placeholder component is retained, but no admin sidebar route uses it.

## Scope and persistence

Only authentication is backed by real application state. Plans, garage/team/station forms, transfers, support replies,
message schedules, permissions and audit entries are demonstrations. No funds are transferred, emails/SMS are sent,
or real permissions changed.

Plan drafts, transfer drafts, support conversations and message drafts/logs use browser session storage where supported.
Static historical tables keep the supplied snapshots. The message form allows the design's May 2025 demonstration date;
it is not a production scheduler. Unknown audience sizes are shown as unknown. Individual-recipient messaging,
attachments, exports, persistence APIs and real delivery/payment integrations are outside the supplied scope.
