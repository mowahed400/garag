import type { TranslationKey } from '@/i18n';
import type { FinanceScreen } from '@/types/finance';

export type OperationsScreen = FinanceScreen & {
    navKey: TranslationKey;
    search?: TranslationKey;
    footerActions: FinanceScreen['actions'];
};
// Static subscription, billing and administration snapshots from the saved Figma layer tree.
export const operationsScreens = {
    subscriptions: {
        title: 'ops.subscriptions',
        subtitle: 'ops.plans.company.and.garage.agreements.and.renewals',
        actions: [
            {
                label: 'ops.create.plan',
                href: '/subscriptions/plans/create',
            },
        ],
        filters: [
            'ops.all.plans',
            'ops.billing.cycle',
            'ops.subscription.status',
        ],
        stats: [],
        blocks: [
            {
                kind: 'table',
                title: 'ops.subscription.and.billing.agreements',
                columns: [
                    'ops.organization',
                    'ops.garage',
                    'ops.plan',
                    'ops.cycle',
                    'ops.price.per.cycle',
                    'ops.commission',
                    'ops.renewal.or.due.date',
                    'ops.status',
                ],
                rows: [
                    {
                        cells: [
                            {
                                value: {
                                    text: 'ops.al.mansour.company',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.mansour.garage',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.professional',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.monthly',
                                },
                            },
                            {
                                value: {
                                    amount: 150000,
                                },
                            },
                            {
                                value: {
                                    text: 'ops.2',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.june.24',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.active.paid',
                                },
                                tone: 'success',
                            },
                        ],
                        href: '/subscriptions/plans/pro',
                    },
                    {
                        cells: [
                            {
                                value: {
                                    text: 'ops.al.shatt.group',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.shatt.garage',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.basic',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.monthly',
                                },
                            },
                            {
                                value: {
                                    amount: 75000,
                                },
                            },
                            {
                                value: {
                                    text: 'ops.2.5',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.may.28',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.awaiting.payment',
                                },
                                tone: 'warning',
                            },
                        ],
                        href: '/subscriptions/plans/basic',
                    },
                    {
                        cells: [
                            {
                                value: {
                                    text: 'ops.karrada.municipality',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.municipal.parking',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.enterprise',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.annual',
                                },
                            },
                            {
                                value: {
                                    amount: 3500000,
                                },
                            },
                            {
                                value: {
                                    text: 'ops.1.5',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.may.20',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.overdue',
                                },
                                tone: 'danger',
                            },
                        ],
                        href: '/subscriptions/plans/enterprise',
                    },
                ],
                minWidth: '960px',
            },
        ],
        footerActions: [],
        navKey: 'nav.subscriptions',
    },
    invoices: {
        title: 'ops.invoices',
        subtitle:
            'ops.subscription.and.commission.invoices.due.dates.and.payment.status',
        actions: [
            {
                label: 'ops.export.invoices',
                inactive: true,
            },
        ],
        filters: [
            'ops.period',
            'ops.type',
            'ops.status.41',
            'ops.organization.42',
        ],
        stats: [
            {
                label: 'ops.paid',
                value: {
                    text: 'ops.4.8.million.iqd',
                },
                hint: 'ops.for.this.period',
            },
            {
                label: 'ops.due',
                value: {
                    amount: 680000,
                },
                hint: 'ops.within.payment.period',
            },
            {
                label: 'ops.overdue',
                value: {
                    amount: 350000,
                },
                hint: 'ops.7.invoices',
            },
        ],
        blocks: [
            {
                kind: 'table',
                title: 'ops.invoice.history',
                columns: [
                    'ops.invoice.number',
                    'ops.organization',
                    'ops.item',
                    'ops.amount',
                    'ops.due.date',
                    'ops.status',
                ],
                rows: [
                    {
                        cells: [
                            {
                                value: {
                                    literal: 'INV-02541',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.al.mansour.company',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.professional',
                                },
                            },
                            {
                                value: {
                                    amount: 150000,
                                },
                            },
                            {
                                value: {
                                    text: 'ops.may.24.2025',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.paid.50',
                                },
                                tone: 'success',
                            },
                        ],
                        href: '/invoices/INV-02541',
                    },
                    {
                        cells: [
                            {
                                value: {
                                    literal: 'INV-02536',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.al.shatt.group',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.basic',
                                },
                            },
                            {
                                value: {
                                    amount: 75000,
                                },
                            },
                            {
                                value: {
                                    text: 'ops.may.28.2025',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.due.52',
                                },
                                tone: 'warning',
                            },
                        ],
                    },
                    {
                        cells: [
                            {
                                value: {
                                    literal: 'INV-02518',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.karrada.municipality',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.enterprise',
                                },
                            },
                            {
                                value: {
                                    amount: 350000,
                                },
                            },
                            {
                                value: {
                                    text: 'ops.may.20.2025',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.overdue.54',
                                },
                                tone: 'danger',
                            },
                        ],
                    },
                    {
                        cells: [
                            {
                                value: {
                                    literal: 'INV-02509',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.al.mansour.company',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.payment.commission',
                                },
                            },
                            {
                                value: {
                                    amount: 22500,
                                },
                            },
                            {
                                value: {
                                    text: 'ops.may.18.2025',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.paid.50',
                                },
                                tone: 'success',
                            },
                        ],
                    },
                ],
                minWidth: '640px',
            },
        ],
        footerActions: [],
        navKey: 'nav.invoices',
        search: 'ops.search.by.invoice.number',
    },
    invoice: {
        title: 'ops.invoice.inv.02541',
        subtitle: 'ops.al.mansour.company.mansour.garage.iraqi.dinar',
        actions: [
            {
                label: 'ops.download.pdf',
                inactive: true,
            },
        ],
        filters: [],
        stats: [],
        blocks: [
            {
                kind: 'group',
                blocks: [
                    {
                        kind: 'details',
                        title: 'ops.linked.payment',
                        rows: [
                            {
                                label: 'ops.payment.reference',
                                value: {
                                    literal: 'PAY-07821',
                                },
                            },
                            {
                                label: 'ops.payment.method',
                                value: {
                                    text: 'ops.bank.transfer',
                                },
                            },
                            {
                                label: 'ops.paid.at',
                                value: {
                                    text: 'ops.may.24.09.50',
                                },
                            },
                            {
                                label: 'ops.amount.collected',
                                value: {
                                    amount: 150000,
                                },
                            },
                        ],
                    },
                    {
                        kind: 'details',
                        title: 'ops.invoice.information',
                        rows: [
                            {
                                label: 'ops.issued',
                                value: {
                                    text: 'ops.may.24.2025',
                                },
                            },
                            {
                                label: 'ops.due.date',
                                value: {
                                    text: 'ops.may.24.2025',
                                },
                            },
                            {
                                label: 'ops.service.period',
                                value: {
                                    text: 'ops.may.24.june.23',
                                },
                            },
                            {
                                label: 'ops.status',
                                value: {
                                    text: 'ops.paid.50',
                                },
                            },
                        ],
                    },
                ],
            },
            {
                kind: 'table',
                title: 'ops.invoice.items',
                columns: [
                    'ops.item',
                    'ops.quantity',
                    'ops.unit.price',
                    'ops.total',
                ],
                rows: [
                    {
                        cells: [
                            {
                                value: {
                                    text: 'ops.monthly.professional.subscription',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.1',
                                },
                            },
                            {
                                value: {
                                    amount: 150000,
                                },
                            },
                            {
                                value: {
                                    amount: 150000,
                                },
                            },
                        ],
                    },
                ],
                minWidth: '640px',
            },
        ],
        footerActions: [
            {
                label: 'ops.email.a.copy',
                inactive: true,
            },
            {
                label: 'ops.back.to.invoices',
                href: '/invoices',
            },
        ],
        navKey: 'nav.invoices',
    },
    fines: {
        title: 'ops.fines',
        subtitle:
            'ops.track.violations.payments.and.appeals.by.period.and.location',
        actions: [
            {
                label: 'ops.export.fines',
                inactive: true,
            },
        ],
        filters: [
            'ops.from.may.1.2025',
            'ops.to.may.24.2025',
            'ops.all.governorates',
            'ops.status.41',
        ],
        stats: [
            {
                label: 'ops.total.violations',
                value: {
                    text: 'ops.132',
                },
                hint: 'ops.in.this.period',
            },
            {
                label: 'ops.unpaid',
                value: {
                    text: 'ops.28',
                },
                hint: 'ops.awaiting.collection',
            },
            {
                label: 'ops.collected.amounts',
                value: {
                    amount: 1560000,
                },
                hint: 'ops.from.paid.fines',
            },
            {
                label: 'ops.open.appeals',
                value: {
                    text: 'ops.4',
                },
                hint: 'ops.awaiting.review',
            },
        ],
        blocks: [
            {
                kind: 'table',
                title: 'ops.fine.history',
                columns: [
                    'ops.violation',
                    'ops.plate.number',
                    'ops.location',
                    'ops.issued.at',
                    'ops.amount',
                    'ops.status',
                ],
                rows: [
                    {
                        cells: [
                            {
                                value: {
                                    literal: 'VI-00631',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.baghdad.21.b.4821',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.mansour.garage',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.may.24.10.32',
                                },
                            },
                            {
                                value: {
                                    amount: 15000,
                                },
                            },
                            {
                                value: {
                                    text: 'ops.unpaid',
                                },
                                tone: 'warning',
                            },
                        ],
                        href: '/fines/VI-00631',
                    },
                    {
                        cells: [
                            {
                                value: {
                                    literal: 'VI-00629',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.baghdad.22.a.6174',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.al.ruwad.street',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.may.24.09.18',
                                },
                            },
                            {
                                value: {
                                    amount: 10000,
                                },
                            },
                            {
                                value: {
                                    text: 'ops.paid.50',
                                },
                                tone: 'success',
                            },
                        ],
                    },
                    {
                        cells: [
                            {
                                value: {
                                    literal: 'VI-00625',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.basra.14.j.3605',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.shatt.garage',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.may.23.17.40',
                                },
                            },
                            {
                                value: {
                                    amount: 20000,
                                },
                            },
                            {
                                value: {
                                    text: 'ops.open.appeal',
                                },
                                tone: 'brand',
                            },
                        ],
                    },
                    {
                        cells: [
                            {
                                value: {
                                    literal: 'VI-00619',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.baghdad.22.a.12345',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.karrada.garage',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.may.22.16.05',
                                },
                            },
                            {
                                value: {
                                    amount: 15000,
                                },
                            },
                            {
                                value: {
                                    text: 'ops.cancelled',
                                },
                                tone: 'neutral',
                            },
                        ],
                    },
                ],
                minWidth: '640px',
            },
        ],
        footerActions: [],
        navKey: 'nav.fines',
        search: 'ops.search.by.plate.number',
    },
    fine: {
        title: 'ops.violation.vi.00631',
        subtitle: 'ops.mansour.garage.may.24.2025.10.32',
        actions: [
            {
                label: 'ops.download.ticket',
                inactive: true,
            },
        ],
        filters: [],
        stats: [],
        blocks: [
            {
                kind: 'group',
                blocks: [
                    {
                        kind: 'details',
                        title: 'ops.financial.status',
                        rows: [
                            {
                                label: 'ops.value',
                                value: {
                                    amount: 15000,
                                },
                            },
                            {
                                label: 'ops.payment.status',
                                value: {
                                    text: 'ops.unpaid',
                                },
                            },
                            {
                                label: 'ops.appeal.status',
                                value: {
                                    text: 'ops.no.appeal',
                                },
                            },
                            {
                                label: 'ops.notification',
                                value: {
                                    text: 'ops.mawqif.delivered',
                                },
                            },
                        ],
                    },
                    {
                        kind: 'details',
                        title: 'ops.violation.information',
                        rows: [
                            {
                                label: 'ops.plate',
                                value: {
                                    text: 'ops.baghdad.21.b.4821',
                                },
                            },
                            {
                                label: 'ops.user',
                                value: {
                                    text: 'ops.noor.ali.hassan.u.10428',
                                },
                            },
                            {
                                label: 'ops.reason',
                                value: {
                                    text: 'ops.exceeded.paid.parking.duration',
                                },
                            },
                            {
                                label: 'ops.supervisor',
                                value: {
                                    text: 'ops.hassan.jassim.in.032',
                                },
                            },
                        ],
                    },
                ],
            },
            {
                kind: 'table',
                title: 'ops.attached.evidence',
                columns: [
                    'ops.evidence',
                    'ops.captured.by',
                    'ops.time',
                    'ops.status',
                ],
                rows: [
                    {
                        cells: [
                            {
                                value: {
                                    text: 'ops.plate.photo',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.hassan.jassim',
                                },
                            },
                            {
                                value: {
                                    time: '10:31',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.attached',
                                },
                                tone: 'success',
                            },
                        ],
                    },
                    {
                        cells: [
                            {
                                value: {
                                    text: 'ops.parking.location.photo',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.hassan.jassim',
                                },
                            },
                            {
                                value: {
                                    time: '10:32',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.attached',
                                },
                                tone: 'success',
                            },
                        ],
                    },
                ],
                minWidth: '640px',
            },
        ],
        footerActions: [
            {
                label: 'ops.send.payment.reminder',
                inactive: true,
            },
            {
                label: 'ops.view.status.history',
                inactive: true,
            },
        ],
        navKey: 'nav.fines',
    },
    support: {
        title: 'ops.support',
        subtitle:
            'ops.one.inbox.for.mawqif.garajy.the.company.portal.and.the.website',
        actions: [
            {
                label: 'ops.new.ticket',
                inactive: true,
            },
        ],
        filters: [
            'ops.channel',
            'ops.priority',
            'ops.assignee',
            'ops.status.41',
        ],
        stats: [
            {
                label: 'ops.awaiting.reply',
                value: {
                    text: 'ops.12',
                },
                hint: 'ops.4.high.priority',
            },
            {
                label: 'ops.in.progress',
                value: {
                    text: 'ops.18',
                },
                hint: 'ops.9.assigned.today',
            },
            {
                label: 'ops.closed.today',
                value: {
                    text: 'ops.27',
                },
                hint: 'ops.average.reply.26.minutes',
            },
        ],
        blocks: [
            {
                kind: 'table',
                title: 'ops.ticket.inbox',
                columns: [
                    'ops.ticket',
                    'ops.requester',
                    'ops.channel.178',
                    'ops.subject',
                    'ops.status',
                    'ops.last.updated',
                ],
                rows: [
                    {
                        cells: [
                            {
                                value: {
                                    literal: 'SUP-0184',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.noor.ali.hassan',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.mawqif',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.payment.inquiry',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.awaiting.reply',
                                },
                                tone: 'warning',
                            },
                            {
                                value: {
                                    time: '10:42',
                                },
                            },
                        ],
                        href: '/support/SUP-0184',
                    },
                    {
                        cells: [
                            {
                                value: {
                                    literal: 'SUP-0182',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.al.mansour.company',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.company.portal',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.subscription.renewal',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.in.progress',
                                },
                                tone: 'warning',
                            },
                            {
                                value: {
                                    time: '10:15',
                                },
                            },
                        ],
                    },
                    {
                        cells: [
                            {
                                value: {
                                    literal: 'SUP-0179',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.haider.ali',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.garajy',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.plate.scanning.issue',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.in.progress',
                                },
                                tone: 'warning',
                            },
                            {
                                value: {
                                    time: '09:45',
                                },
                            },
                        ],
                    },
                    {
                        cells: [
                            {
                                value: {
                                    literal: 'SUP-0177',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.zainab.kareem',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.website',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.registration.confirmation',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.closed',
                                },
                                tone: 'success',
                            },
                            {
                                value: {
                                    text: 'ops.yesterday',
                                },
                            },
                        ],
                    },
                ],
                minWidth: '640px',
            },
        ],
        footerActions: [],
        navKey: 'nav.support',
        search: 'ops.search.by.ticket.number',
    },
    messages: {
        title: 'ops.notifications.and.messages',
        subtitle: 'ops.reach.drivers.garage.teams.and.operators',
        actions: [
            {
                label: 'ops.create.message',
                href: '/messages/create',
            },
        ],
        filters: [],
        stats: [
            {
                label: 'ops.in.app',
                value: {
                    text: 'ops.2.413',
                },
                hint: 'ops.delivered',
            },
            {
                label: 'ops.email',
                value: {
                    text: 'ops.792',
                },
                hint: 'ops.delivered',
            },
            {
                label: 'ops.sms.messages',
                value: {
                    text: 'ops.136',
                },
                hint: 'ops.delivered',
            },
            {
                label: 'ops.scheduled',
                value: {
                    text: 'ops.3',
                },
                hint: 'ops.awaiting.delivery',
            },
        ],
        blocks: [
            {
                kind: 'table',
                title: 'ops.recent.campaigns',
                columns: [
                    'ops.title',
                    'ops.audience',
                    'ops.channel.178',
                    'ops.schedule',
                    'ops.status',
                ],
                rows: [
                    {
                        cells: [
                            {
                                value: {
                                    text: 'ops.subscription.renewal.reminder',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.garage.owners',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.email.196',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.may.24.10.00',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.sent',
                                },
                                tone: 'success',
                            },
                        ],
                    },
                    {
                        cells: [
                            {
                                value: {
                                    text: 'ops.planned.maintenance.notice',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.baghdad.teams',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.in.app.email',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.may.26.02.00',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.scheduled',
                                },
                                tone: 'brand',
                            },
                        ],
                    },
                    {
                        cells: [
                            {
                                value: {
                                    text: 'ops.website.terms.update',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.website.registrants',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.email.196',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.not.specified',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.draft',
                                },
                                tone: 'neutral',
                            },
                        ],
                    },
                ],
                minWidth: '640px',
            },
        ],
        footerActions: [],
        navKey: 'nav.messages',
    },
    messageLog: {
        title: 'ops.delivery.log',
        subtitle:
            'ops.delivery.results.and.failures.for.each.channel.and.delivery.schedule',
        actions: [
            {
                label: 'ops.export.log',
                inactive: true,
            },
        ],
        filters: ['ops.last.30.days', 'ops.channel', 'ops.delivery.status'],
        stats: [],
        blocks: [
            {
                kind: 'table',
                title: 'ops.delivery.results',
                columns: [
                    'ops.campaign',
                    'ops.channel.178',
                    'ops.recipients',
                    'ops.delivered.226',
                    'ops.failed',
                    'ops.status',
                ],
                rows: [
                    {
                        cells: [
                            {
                                value: {
                                    text: 'ops.subscription.renewal.reminder',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.email.196',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.35',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.33',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.2.218',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.sent',
                                },
                                tone: 'success',
                            },
                        ],
                    },
                    {
                        cells: [
                            {
                                value: {
                                    text: 'ops.planned.maintenance.notice',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.in.app',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.86',
                                },
                            },
                            {
                                value: {
                                    literal: '—',
                                },
                            },
                            {
                                value: {
                                    literal: '—',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.scheduled',
                                },
                                tone: 'brand',
                            },
                        ],
                    },
                    {
                        cells: [
                            {
                                value: {
                                    text: 'ops.planned.maintenance.notice',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.email.196',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.86',
                                },
                            },
                            {
                                value: {
                                    literal: '—',
                                },
                            },
                            {
                                value: {
                                    literal: '—',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.scheduled',
                                },
                                tone: 'brand',
                            },
                        ],
                    },
                    {
                        cells: [
                            {
                                value: {
                                    text: 'ops.privacy.update',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.email.196',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.124',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.120',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.4',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.sent',
                                },
                                tone: 'success',
                            },
                        ],
                    },
                ],
                minWidth: '640px',
            },
            {
                kind: 'info',
                title: 'ops.follow.up.on.failed.deliveries',
                body: 'ops.review.invalid.addresses.and.request.a.resend.only.to.affected.recipients',
            },
        ],
        footerActions: [],
        navKey: 'nav.messages',
    },
    roles: {
        title: 'ops.roles.and.permissions',
        subtitle:
            'ops.control.access.to.platform.data.and.sensitive.operations',
        actions: [
            {
                label: 'ops.add.administrator',
                inactive: true,
            },
        ],
        filters: [],
        stats: [],
        blocks: [
            {
                kind: 'table',
                title: 'ops.permissions.matrix',
                columns: [
                    'ops.role',
                    'ops.users',
                    'ops.garages.and.teams',
                    'ops.billing',
                    'ops.support.and.communications',
                ],
                rows: [
                    {
                        cells: [
                            {
                                value: {
                                    text: 'ops.platform.administrator',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.manage',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.manage',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.manage',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.manage',
                                },
                            },
                        ],
                    },
                    {
                        cells: [
                            {
                                value: {
                                    text: 'ops.operations.administrator',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.view',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.manage',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.view',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.view',
                                },
                            },
                        ],
                    },
                    {
                        cells: [
                            {
                                value: {
                                    text: 'ops.finance.administrator',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.no.access',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.view',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.manage',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.no.access',
                                },
                            },
                        ],
                    },
                    {
                        cells: [
                            {
                                value: {
                                    text: 'ops.support.administrator',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.limited.view',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.limited.view',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.no.access',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.manage',
                                },
                            },
                        ],
                    },
                ],
                minWidth: '640px',
            },
            {
                kind: 'info',
                title: 'ops.account.protection',
                body: 'ops.two.factor.authentication.is.required.role.changes.and.bulk.messaging.are.recorded.in.the.audit.log',
            },
        ],
        footerActions: [],
        navKey: 'nav.roles',
    },
    audit: {
        title: 'ops.audit.log',
        subtitle:
            'ops.track.sign.ins.sensitive.changes.financial.actions.and.messaging',
        actions: [
            {
                label: 'ops.export.log',
                inactive: true,
            },
        ],
        filters: [
            'ops.last.7.days',
            'ops.all.administrators',
            'ops.event.type',
            'ops.result',
        ],
        stats: [],
        blocks: [
            {
                kind: 'table',
                title: 'ops.administration.events',
                columns: [
                    'ops.date.and.time',
                    'ops.administrator',
                    'ops.event',
                    'ops.reference',
                    'ops.result.274',
                ],
                rows: [
                    {
                        cells: [
                            {
                                value: {
                                    text: 'ops.may.24.10.42',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.sara.ahmed',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.replied.to.ticket',
                                },
                            },
                            {
                                value: {
                                    literal: 'SUP-0184',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.succeeded',
                                },
                                tone: 'success',
                            },
                        ],
                        href: '/support/SUP-0184',
                    },
                    {
                        cells: [
                            {
                                value: {
                                    text: 'ops.may.24.10.00',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.ali.mohammed',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.sent.renewal.reminder',
                                },
                            },
                            {
                                value: {
                                    literal: 'MSG-0072',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.succeeded',
                                },
                                tone: 'success',
                            },
                        ],
                    },
                    {
                        cells: [
                            {
                                value: {
                                    text: 'ops.may.24.09.50',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.rana.abbas',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.approved.payment',
                                },
                            },
                            {
                                value: {
                                    literal: 'INV-02541',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.succeeded',
                                },
                                tone: 'success',
                            },
                        ],
                        href: '/invoices/INV-02541',
                    },
                    {
                        cells: [
                            {
                                value: {
                                    text: 'ops.may.24.08.25',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.platform.administrator',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.changed.plan.commission',
                                },
                            },
                            {
                                value: {
                                    literal: 'PLAN-PRO',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.succeeded',
                                },
                                tone: 'success',
                            },
                        ],
                        href: '/subscriptions/plans/pro',
                    },
                    {
                        cells: [
                            {
                                value: {
                                    text: 'ops.may.23.17.43',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.unknown.account',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.unverified.sign.in',
                                },
                            },
                            {
                                value: {
                                    literal: 'AUTH-031',
                                },
                            },
                            {
                                value: {
                                    text: 'ops.rejected',
                                },
                                tone: 'danger',
                            },
                        ],
                    },
                ],
                minWidth: '640px',
            },
            {
                kind: 'info',
                title: 'ops.read.only',
                body: 'ops.each.event.includes.the.actor.reference.and.local.timestamp',
            },
        ],
        footerActions: [],
        navKey: 'nav.auditLog',
    },
} satisfies Record<string, OperationsScreen>;
export type OperationsScreenName = keyof typeof operationsScreens;
