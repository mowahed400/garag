# Masteradmin Checklist

Figma: https://www.figma.com/design/mO2UpUyeHVIuuVeQfRGEzi/Untitled--Copy-?node-id=16-665
Final review: all 63 designed frames are implemented; see [masteradmin-qa.md](masteradmin-qa.md).
All frames are 1440×960. Status: `todo` → `done`. Route names are Laravel route names (Wayfinder: `@/routes/...`).
`{garage}` etc. are mock slugs/IDs resolved from `resources/js/mocks`.

Figma lays frames out left-to-right with right-aligned Arabic text. In code the DOM follows reading order, so every
horizontal row is the reverse of the Figma child order (e.g. the dark KPI card is the last Figma child = right-most =
first in RTL reading order). Bar charts keep a left-to-right time axis in both languages, as in the design.

## 01 · الدخول والقيادة (section 23:661)

| Frame          | Node   | URL                     | Route name                   | Status |
| -------------- | ------ | ----------------------- | ---------------------------- | ------ |
| شاشة البداية   | 23:662 | `/admin`                | `admin.splash`               | done   |
| تسجيل الدخول   | 23:693 | `/login`                | `login` (Fortify)            | done   |
| التحقق الثنائي | 23:730 | `/two-factor-challenge` | `two-factor.login` (Fortify) | done   |
| نظرة عامة      | 23:765 | `/dashboard`            | `dashboard`                  | done   |
| تحليلات المنصة  | 23:873 | `/analytics`            | `analytics`                  | done   |

## 02 · الحسابات والتشغيل (section 23:981)

| Frame                                              | Node    | URL                                  | Route name                 | Status |
| -------------------------------------------------- | ------- | ------------------------------------ | -------------------------- | ------ |
| المستخدمون                                         | 23:982  | `/users`                             | `users.index`              | done   |
| ملف المستخدم (tab النشاط)                          | 23:1090 | `/users/{user}`                      | `users.show`               | done   |
| ملف المستخدم · السيارات                            | 23:5700 | `/users/{user}/vehicles`             | `users.vehicles`           | done   |
| ملف المستخدم · الحجوزات                            | 23:5888 | `/users/{user}/bookings`             | `users.bookings`           | done   |
| ملف المستخدم · الغرامات                            | 23:6083 | `/users/{user}/fines`                | `users.fines`              | done   |
| ملف المستخدم · الاشتراكات                           | 23:6305 | `/users/{user}/subscriptions`        | `users.subscriptions`      | done   |
| ملف المستخدم · المدفوعات                           | 23:6494 | `/users/{user}/payments`             | `users.payments`           | done   |
| الشركات والبلديات                                  | 23:1198 | `/companies`                         | `companies.index`          | done   |
| الكراجات                                           | 23:1306 | `/garages`                           | `garages.index`            | done   |
| تفاصيل الكراج (tab نظرة عامة)                      | 23:1414 | `/garages/mansour`                   | `garages.show`             | done   |
| تفاصيل الكراج · الدخل                              | 25:1179 | `/garages/{garage}/income`           | `garages.income`           | done   |
| تفاصيل الكراج · المركبات الحالية                   | 37:2702 | `/garages/{garage}/vehicles`         | `garages.vehicles`         | done   |
| تفاصيل الكراج · سجل المركبات السابقة               | 25:1448 | `/garages/{garage}/vehicles/history` | `garages.vehicles.history` | done   |
| تفاصيل الكراج · الموظفون والمراقبون                | 25:1702 | `/garages/{garage}/staff`            | `garages.staff`            | done   |
| تفاصيل الكراج · الاشتراك والفواتير                  | 25:1940 | `/garages/{garage}/billing`          | `garages.billing`          | done   |
| ملف كراج الكرادة                                   | 25:5097 | `/garages/karrada/profile`           | `garages.profile`          | done   |
| ملف كراج الجادرية                                  | 25:5342 | `/garages/jadriya/profile`           | `garages.profile`          | done   |
| ملف كراج الشط                                      | 25:5587 | `/garages/shatt/profile`             | `garages.profile`          | done   |
| ملف كراج النهر                                     | 25:5826 | `/garages/nahr/profile`              | `garages.profile`          | done   |
| إضافة كراج (step 1)                                | 23:1522 | `/garages/create`                    | `garages.create`           | done   |
| إضافة كراج · اختيار الاشتراك                        | 25:2176 | `/garages/create/plan`               | `garages.create.plan`      | done   |
| إضافة كراج · مراجعة البيانات                       | 25:2361 | `/garages/create/review`             | `garages.create.review`    | done   |
| الفريق والمراقبون (tab كل الفريق)                  | 23:1630 | `/team`                              | `team.index`               | done   |
| الفريق والمراقبون · موظفو الكراج                   | 25:2545 | `/team/garage-staff`                 | `team.staff`               | done   |
| الفريق والمراقبون · المراقبون                      | 25:2786 | `/team/supervisors`                  | `team.supervisors`         | done   |
| ملف عضو الفريق                                     | 23:1738 | `/team/{member}`                     | `team.show`                | done   |
| إضافة عضو / تعديل التعيين (not in Figma)           | —       | `/team/create` (`?member=`)          | `team.create`              | done   |
| محطات الوقود (title "دليل البانزينخانات", flagged) | 31:1988 | `/fuel-stations`                     | `fuel-stations.index`      | done   |
| تفاصيل محطة وقود                                   | 31:2184 | `/fuel-stations/{station}`           | `fuel-stations.show`       | done   |
| إضافة محطة وقود                                    | 31:2380 | `/fuel-stations/create`              | `fuel-stations.create`     | done   |

## 03 · الماليات والاشتراكات (section 23:1846)

Finance tab bar (نظرة مالية، محفظة المنصة، دفعات المستخدمين، التحويلات، محافظ الكراجات، الاشتراكات): the
الاشتراكات tab links to the standalone `subscriptions.index` page (as in the prototype). Inside a garage wallet and the
transfer flow, the التحويلات tab points to that garage's transfers (36:2882), so the flow is nested under the garage wallet.

| Frame                                  | Node    | URL                                                 | Route name                             | Status |
| -------------------------------------- | ------- | --------------------------------------------------- | -------------------------------------- | ------ |
| المركز المالي (tab نظرة مالية)         | 23:1847 | `/finance`                                          | `finance.overview`                     | done   |
| إيراد المنصة والعمولات (tab نظرة مالية) | 27:5269 | `/finance/revenue`                                  | `finance.revenue`                      | done   |
| محفظة المنصة                           | 27:4142 | `/finance/platform-wallet`                          | `finance.platform-wallet`              | done   |
| دفعات المستخدمين الإلكترونية            | 27:4303 | `/finance/payments`                                 | `finance.payments.index`               | done   |
| تفاصيل دفعة المستخدم                   | 27:4464 | `/finance/payments/{payment}`                       | `finance.payments.show`                | done   |
| التحويلات وتسويات الملاك                 | 27:4625 | `/finance/transfers`                                | `finance.transfers.index`              | done   |
| تفاصيل التحويل                         | 27:4786 | `/finance/transfers/{transfer}`                     | `finance.transfers.show`               | done   |
| محافظ الكراجات                         | 27:4947 | `/finance/garage-wallets`                           | `finance.wallets.index`                | done   |
| كشف محفظة كراج المنصور                 | 27:5108 | `/finance/garage-wallets/{garage}`                  | `finance.wallets.show`                 | done   |
| محفظة كراج المنصور · التحويلات          | 36:2882 | `/finance/garage-wallets/{garage}/transfers`        | `finance.wallets.transfers`            | done   |
| إنشاء تحويل مستحقات (step 1)           | 36:2142 | `/finance/garage-wallets/{garage}/transfers/create` | `finance.wallets.transfers.create`     | done   |
| مراجعة واعتماد تحويل (step 2)          | 36:2350 | `…/transfers/create/review`                         | `finance.wallets.transfers.review`     | done   |
| تأكيد اعتماد تحويل (step 3)            | 36:2557 | `…/transfers/{transfer}/processing`                 | `finance.wallets.transfers.processing` | done   |
| اكتمل التحويل · تأكيد البنك            | 37:2234 | `…/transfers/{transfer}/completed`                  | `finance.wallets.transfers.completed`  | done   |
| تعذّر التحويل · رفض البنك               | 37:2367 | `…/transfers/{transfer}/failed`                     | `finance.wallets.transfers.failed`     | done   |
| الاشتراكات                              | 23:1955 | `/subscriptions`                                    | `subscriptions.index`                  | done   |
| إعداد الباقة                           | 23:2063 | `/subscriptions/plans/{plan}`                       | `subscriptions.plans.edit`             | done   |
| الفواتير                               | 23:2171 | `/invoices`                                         | `invoices.index`                       | done   |
| تفاصيل الفاتورة                        | 23:2279 | `/invoices/{invoice}`                               | `invoices.show`                        | done   |
| الغرامات                               | 23:2387 | `/fines`                                            | `fines.index`                          | done   |
| تفاصيل المخالفة                        | 23:2495 | `/fines/{fine}`                                     | `fines.show`                           | done   |

Shell reference layers inside 27:4303 (not screens): مساحة العمل 27:4304, التنقل الرئيسي 27:4405.

## 04 · الدعم والاتصالات والإدارة (section 23:2603)

| Frame                                | Node    | URL                        | Route name         | Status |
| ------------------------------------ | ------- | -------------------------- | ------------------ | ------ |
| الدعم الفني                          | 23:2604 | `/support`                 | `support.index`    | done   |
| محادثة الدعم                         | 23:2712 | `/support/{ticket}`        | `support.show`     | done   |
| الإشعارات والرسائل (tab مركز التواصل) | 23:2820 | `/messages`                | `messages.index`   | done   |
| إنشاء رسالة (step 1)                 | 23:2928 | `/messages/create`         | `messages.create`  | done   |
| معاينة الإرسال (step 2)               | 23:3036 | `/messages/create/preview` | `messages.preview` | done   |
| سجل الإرسال (tab + step 3)            | 23:3144 | `/messages/log`            | `messages.log`     | done   |
| الأدوار والصلاحيات                     | 23:3252 | `/roles`                   | `roles.index`      | done   |
| سجل التدقيق                          | 23:3360 | `/audit-log`               | `audit-log`        | done   |

## Figma vs brief

- 63 frames in Figma, 63 in the brief; names match one-to-one. Nothing missing or extra.
- No prototype links in section 04, for الفواتير / الغرامات / الاشتراكات rows, or to إيراد المنصة والعمولات; these are
  wired by the obvious row/tab click.
- Only two Figma variables exist (`ink` #14211D, `white`); all other tokens are taken from layer styles.
