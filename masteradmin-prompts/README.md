# Garajy Master Admin: Claude Code Prompts

Run these prompts in Claude Code in order, ideally one per session (or `/clear` between them).

1. Duplicate the Figma file to your drafts and put the new link in place of `<FIGMA_LINK>` in `00-brief-and-foundation.md`.
2. Run `00`. It creates `docs/masteradmin-brief.md` and `docs/masteradmin-checklist.md`, which every later prompt reads. Review the checklist before continuing.
3. Run the rest in order:

| #   | File                               | Builds                                                    |
| --- | ---------------------------------- | --------------------------------------------------------- |
| 00  | 00-brief-and-foundation.md         | Brief, checklist, tokens, i18n, layout, shared components |
| 01  | 01-auth.md                         | Splash, login, 2FA (real Fortify auth)                    |
| 02  | 02-overview-analytics.md           | نظرة عامة، تحليلات المنصة                                  |
| 03  | 03-users.md                        | المستخدمون + ملف المستخدم (6 tabs)                        |
| 04  | 04-companies-garages.md            | الشركات والبلديات، الكراجات، تفاصيل الكراج، ملف كراج      |
| 05  | 05-add-garage.md                   | إضافة كراج wizard (3 steps)                               |
| 06  | 06-team-fuel-stations.md           | الفريق والمراقبون، محطات الوقود                           |
| 07  | 07-finance-wallets-payments.md     | المركز المالي، المحافظ، دفعات المستخدمين                  |
| 08  | 08-transfers.md                    | التحويلات + transfer flow                                  |
| 09  | 09-subscriptions-invoices-fines.md | الاشتراكات، الفواتير، الغرامات                             |
| 10  | 10-support-messaging.md            | الدعم الفني، الإشعارات والرسائل                            |
| 11  | 11-roles-audit.md                  | الأدوار والصلاحيات، سجل التدقيق                             |
| 12  | 12-final-qa.md                     | Final review, RTL/LTR check, lint/tests                   |
