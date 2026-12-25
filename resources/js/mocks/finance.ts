import type { FinanceScreen } from '@/types/finance';
import { transferScreens } from './transfers';

// Static May 24–25, 2025 examples from the saved Figma finance frames.
export const financeScreens = {
    ...transferScreens,
    overview: {
        title: 'finance.financial.center',
        subtitle:
            'finance.follow.booking.funds.from.user.payment.to.the.platform',
        actions: [
            {
                label: 'finance.export.financial.report',
                inactive: true,
            },
        ],
        filters: [
            'finance.last.30.days',
            'finance.all.organizations',
            'finance.governorate',
            'finance.iraqi.dinar',
        ],
        stats: [
            {
                label: 'finance.platform.revenue',
                value: {
                    text: 'finance.5.6.million.iqd',
                },
                hint: 'finance.subscriptions.commissions.last.30.days',
            },
            {
                label: 'finance.total.parking.income',
                value: {
                    text: 'finance.42.8.million.iqd',
                },
                hint: 'finance.before.commission.last.30.days',
            },
            {
                label: 'finance.garage.funds.held',
                value: {
                    amount: 1475000.0,
                },
                hint: 'finance.may.24.closing.balance.independent.of.period.filter',
            },
            {
                label: 'finance.balance.available.for.transfer',
                value: {
                    amount: 1200000.0,
                },
                hint: 'finance.from.funds.held.may.24.closing',
            },
        ],
        blocks: [
            {
                kind: 'caption',
                text: 'finance.may.24.2025.reconciliation.batch.illustrative.figures',
            },
            {
                kind: 'flow',
                cards: [
                    {
                        label: 'finance.1.booking.collections',
                        value: {
                            amount: 8750000.0,
                        },
                        hint: 'finance.received.in.platform.wallet.before.refunds',
                    },
                    {
                        label: 'finance.2.platform.commission',
                        value: {
                            amount: 170000.0,
                        },
                        hint: 'finance.2.of.net.collections.after.refunds',
                    },
                    {
                        label: 'finance.3.net.garage.entitlement',
                        value: {
                            amount: 8330000.0,
                        },
                        hint: 'finance.before.transfers.to.owners',
                    },
                ],
            },
            {
                kind: 'group',
                blocks: [
                    {
                        kind: 'table',
                        title: 'finance.recent.user.payments',
                        columns: [
                            'finance.reference',
                            'finance.user',
                            'finance.amount',
                            'finance.status',
                        ],
                        rows: [
                            {
                                cells: [
                                    {
                                        value: {
                                            literal: 'PAY-07942',
                                        },
                                    },
                                    {
                                        value: {
                                            text: 'finance.noor.ali.hassan',
                                        },
                                    },
                                    {
                                        value: {
                                            amount: 5000.0,
                                        },
                                    },
                                    {
                                        value: {
                                            text: 'finance.collected',
                                        },
                                        tone: 'success',
                                    },
                                ],
                                href: '/finance/payments/PAY-07942',
                            },
                            {
                                cells: [
                                    {
                                        value: {
                                            literal: 'PAY-07939',
                                        },
                                    },
                                    {
                                        value: {
                                            text: 'finance.zaid.kareem',
                                        },
                                    },
                                    {
                                        value: {
                                            amount: 10000.0,
                                        },
                                    },
                                    {
                                        value: {
                                            text: 'finance.collected',
                                        },
                                        tone: 'success',
                                    },
                                ],
                            },
                            {
                                cells: [
                                    {
                                        value: {
                                            literal: 'PAY-07932',
                                        },
                                    },
                                    {
                                        value: {
                                            text: 'finance.maryam.abbas',
                                        },
                                    },
                                    {
                                        value: {
                                            amount: 7500.0,
                                        },
                                    },
                                    {
                                        value: {
                                            text: 'finance.refunded',
                                        },
                                        tone: 'warning',
                                    },
                                ],
                            },
                        ],
                        minWidth: '480px',
                    },
                    {
                        kind: 'table',
                        title: 'finance.recent.transfers',
                        columns: [
                            'finance.reference',
                            'finance.destination',
                            'finance.amount',
                            'finance.status',
                        ],
                        rows: [
                            {
                                cells: [
                                    {
                                        value: {
                                            literal: 'ST-0708',
                                        },
                                    },
                                    {
                                        value: {
                                            text: 'finance.al.mansour.company',
                                        },
                                    },
                                    {
                                        value: {
                                            amount: 1240000.0,
                                        },
                                    },
                                    {
                                        value: {
                                            text: 'finance.completed',
                                        },
                                        tone: 'success',
                                    },
                                ],
                                href: '/finance/transfers/ST-0708',
                            },
                            {
                                cells: [
                                    {
                                        value: {
                                            literal: 'ST-0711',
                                        },
                                    },
                                    {
                                        value: {
                                            text: 'finance.al.mansour.company.karrada',
                                        },
                                    },
                                    {
                                        value: {
                                            amount: 275000.0,
                                        },
                                    },
                                    {
                                        value: {
                                            text: 'finance.transferring',
                                        },
                                        tone: 'warning',
                                    },
                                ],
                                href: '/finance/transfers',
                            },
                            {
                                cells: [
                                    {
                                        value: {
                                            literal: 'TR-0318',
                                        },
                                    },
                                    {
                                        value: {
                                            text: 'finance.karrada.garage.wallet',
                                        },
                                    },
                                    {
                                        value: {
                                            amount: 50000.0,
                                        },
                                    },
                                    {
                                        value: {
                                            text: 'finance.completed.internal',
                                        },
                                        tone: 'success',
                                    },
                                ],
                                href: '/finance/transfers',
                            },
                        ],
                        minWidth: '480px',
                    },
                ],
            },
            {
                kind: 'info',
                title: 'finance.how.to.read.these.figures',
                body: 'finance.the.period.filter.applies.to.revenue.and.income.balances',
            },
        ],
    },
    revenue: {
        title: 'finance.platform.revenue.and.commissions',
        subtitle:
            'finance.commission.on.eligible.bookings.and.garage.subscriptions.excluding.funds',
        actions: [
            {
                label: 'finance.export.revenue.ledger',
                inactive: true,
            },
        ],
        filters: [
            'finance.last.30.days',
            'finance.organization',
            'finance.revenue.type',
        ],
        stats: [
            {
                label: 'finance.platform.revenue',
                value: {
                    text: 'finance.5.6.million.iqd',
                },
                hint: 'finance.subscriptions.commissions',
            },
            {
                label: 'finance.commissions',
                value: {
                    text: 'finance.1.4.million.iqd',
                },
                hint: 'finance.per.booking.according.to.plan',
            },
            {
                label: 'finance.collected.subscriptions',
                value: {
                    text: 'finance.4.2.million.iqd',
                },
                hint: 'finance.paid.subscription.income',
            },
        ],
        blocks: [
            {
                kind: 'group',
                blocks: [
                    {
                        kind: 'details',
                        title: 'finance.commission.by.plan',
                        rows: [
                            {
                                label: 'finance.basic',
                                value: {
                                    text: 'finance.2.5.per.eligible.payment',
                                },
                            },
                            {
                                label: 'finance.professional',
                                value: {
                                    text: 'finance.2.per.eligible.payment',
                                },
                            },
                            {
                                label: 'finance.enterprise',
                                value: {
                                    text: 'finance.1.5.per.eligible.payment',
                                },
                            },
                        ],
                    },
                    {
                        kind: 'details',
                        title: 'finance.collected.subscription',
                        rows: [
                            {
                                label: 'finance.invoice.reference',
                                value: {
                                    literal: 'INV-02541',
                                },
                            },
                            {
                                label: 'finance.subscription.amount',
                                value: {
                                    amount: 150000.0,
                                },
                            },
                            {
                                label: 'finance.billing.cycle',
                                value: {
                                    text: 'finance.monthly.professional',
                                },
                            },
                        ],
                    },
                ],
            },
            {
                kind: 'table',
                title: 'finance.latest.revenue.entries',
                columns: [
                    'finance.reference',
                    'finance.source',
                    'finance.basis',
                    'finance.rate',
                    'finance.revenue',
                ],
                rows: [
                    {
                        cells: [
                            {
                                value: {
                                    literal: 'PAY-07942',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.booking.commission.mansour',
                                },
                            },
                            {
                                value: {
                                    amount: 5000.0,
                                },
                            },
                            {
                                value: {
                                    text: 'finance.2',
                                },
                            },
                            {
                                value: {
                                    amount: 100.0,
                                },
                            },
                        ],
                        href: '/finance/payments/PAY-07942',
                    },
                    {
                        cells: [
                            {
                                value: {
                                    literal: 'PAY-07939',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.booking.commission.karrada',
                                },
                            },
                            {
                                value: {
                                    amount: 10000.0,
                                },
                            },
                            {
                                value: {
                                    text: 'finance.2',
                                },
                            },
                            {
                                value: {
                                    amount: 200.0,
                                },
                            },
                        ],
                    },
                    {
                        cells: [
                            {
                                value: {
                                    literal: 'INV-02541',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.mansour.garage.subscription',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.monthly.fee',
                                },
                            },
                            {
                                value: {
                                    literal: '—',
                                },
                            },
                            {
                                value: {
                                    amount: 150000.0,
                                },
                            },
                        ],
                    },
                ],
                minWidth: '760px',
            },
        ],
    },
    platform: {
        title: 'finance.platform.wallet',
        subtitle:
            'finance.booking.collections.and.funds.held.for.garages.are.separate',
        actions: [
            {
                label: 'finance.request.owner.transfer',
                href: '/finance/garage-wallets/mansour/transfers/create',
            },
            {
                label: 'finance.export.wallet.statement',
                inactive: true,
            },
        ],
        filters: [
            'finance.reconciliation.batch.may.24.2025',
            'finance.iraqi.dinar',
        ],
        stats: [
            {
                label: 'finance.funds.held.for.garages',
                value: {
                    amount: 1475000.0,
                },
                hint: 'finance.batch.closing.balance',
            },
            {
                label: 'finance.available.for.transfer',
                value: {
                    amount: 1200000.0,
                },
                hint: 'finance.net.owner.entitlement',
            },
            {
                label: 'finance.reserved.for.ongoing.transfer',
                value: {
                    amount: 275000.0,
                },
                hint: 'finance.until.transfer.confirmation',
            },
            {
                label: 'finance.collected.electronically',
                value: {
                    amount: 8750000.0,
                },
                hint: 'finance.before.refunds.and.commission',
            },
        ],
        blocks: [
            {
                kind: 'group',
                blocks: [
                    {
                        kind: 'details',
                        title: 'finance.booking.batch.reconciliation',
                        rows: [
                            {
                                label: 'finance.total.collections',
                                value: {
                                    amount: 8750000.0,
                                },
                            },
                            {
                                label: 'finance.less.refunds',
                                value: {
                                    amount: 250000.0,
                                },
                            },
                            {
                                label: 'finance.less.platform.commission',
                                value: {
                                    amount: 170000.0,
                                },
                            },
                            {
                                label: 'finance.net.garage.entitlement',
                                value: {
                                    amount: 8330000.0,
                                },
                            },
                            {
                                label: 'finance.less.completed.transfers',
                                value: {
                                    amount: 6855000.0,
                                },
                            },
                            {
                                label: 'finance.closing.balance',
                                value: {
                                    amount: 1475000.0,
                                },
                            },
                        ],
                    },
                    {
                        kind: 'details',
                        title: 'finance.balances.by.garage',
                        rows: [
                            {
                                label: 'finance.mansour.garage',
                                value: {
                                    amount: 620000.0,
                                },
                            },
                            {
                                label: 'finance.karrada.garage',
                                value: {
                                    amount: 500000.0,
                                },
                            },
                            {
                                label: 'finance.jadriya.garage',
                                value: {
                                    amount: 355000.0,
                                },
                            },
                        ],
                    },
                ],
            },
            {
                kind: 'info',
                title: 'finance.collections.are.not.revenue',
                body: 'finance.amounts.owed.to.owners.remain.held.until.the.transfer',
            },
        ],
    },
    payments: {
        title: 'finance.electronic.user.payments',
        subtitle:
            'finance.each.incoming.mawqif.booking.payment.with.its.booking.garage',
        actions: [
            {
                label: 'finance.export.payment.ledger',
                inactive: true,
            },
        ],
        filters: [
            'finance.search.payment.or.booking',
            'finance.may.24.2025',
            'finance.garage',
            'finance.payment.method',
            'finance.status.label',
        ],
        stats: [
            {
                label: 'finance.total.collected',
                value: {
                    amount: 8750000.0,
                },
                hint: 'finance.before.refunds',
            },
            {
                label: 'finance.refunds',
                value: {
                    amount: 250000.0,
                },
                hint: 'finance.amounts.returned.to.users',
            },
            {
                label: 'finance.net.collections',
                value: {
                    amount: 8500000.0,
                },
                hint: 'finance.before.commission',
            },
        ],
        blocks: [
            {
                kind: 'table',
                title: 'finance.electronic.payment.ledger',
                subtitle:
                    'finance.latest.sample.payments.in.the.may.24.batch.garage',
                columns: [
                    'finance.payment.id',
                    'finance.user',
                    'finance.booking.id',
                    'finance.garage.label',
                    'finance.method',
                    'finance.time',
                    'finance.garage.booking.price',
                    'finance.platform.commission',
                    'finance.garage.net',
                    'finance.status',
                ],
                rows: [
                    {
                        cells: [
                            {
                                value: {
                                    literal: 'PAY-07942',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.noor.ali.hassan',
                                },
                            },
                            {
                                value: {
                                    literal: 'BK-20431',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.mansour.garage',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.card',
                                },
                            },
                            {
                                value: {
                                    time: '10:32',
                                },
                            },
                            {
                                value: {
                                    amount: 5000.0,
                                },
                            },
                            {
                                value: {
                                    text: 'finance.100.iqd.2',
                                },
                            },
                            {
                                value: {
                                    amount: 4900.0,
                                },
                            },
                            {
                                value: {
                                    text: 'finance.collected',
                                },
                                tone: 'success',
                            },
                        ],
                        href: '/finance/payments/PAY-07942',
                    },
                    {
                        cells: [
                            {
                                value: {
                                    literal: 'PAY-07939',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.zaid.kareem',
                                },
                            },
                            {
                                value: {
                                    literal: 'BK-20428',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.karrada.garage',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.electronic.wallet',
                                },
                            },
                            {
                                value: {
                                    time: '10:25',
                                },
                            },
                            {
                                value: {
                                    amount: 10000.0,
                                },
                            },
                            {
                                value: {
                                    text: 'finance.200.iqd.2',
                                },
                            },
                            {
                                value: {
                                    amount: 9800.0,
                                },
                            },
                            {
                                value: {
                                    text: 'finance.collected',
                                },
                                tone: 'success',
                            },
                        ],
                    },
                    {
                        cells: [
                            {
                                value: {
                                    literal: 'PAY-07932',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.maryam.abbas',
                                },
                            },
                            {
                                value: {
                                    literal: 'BK-20420',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.jadriya.garage',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.card',
                                },
                            },
                            {
                                value: {
                                    time: '09:52',
                                },
                            },
                            {
                                value: {
                                    amount: 7500.0,
                                },
                            },
                            {
                                value: {
                                    amount: 0.0,
                                },
                            },
                            {
                                value: {
                                    amount: 0.0,
                                },
                            },
                            {
                                value: {
                                    text: 'finance.refunded',
                                },
                                tone: 'warning',
                            },
                        ],
                    },
                    {
                        cells: [
                            {
                                value: {
                                    literal: 'PAY-07929',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.omar.ahmed',
                                },
                            },
                            {
                                value: {
                                    literal: 'BK-20418',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.mansour.garage',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.card',
                                },
                            },
                            {
                                value: {
                                    time: '09:48',
                                },
                            },
                            {
                                value: {
                                    amount: 5000.0,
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
                                    text: 'finance.failed',
                                },
                                tone: 'danger',
                            },
                        ],
                    },
                ],
                minWidth: '1080px',
            },
        ],
    },
    payment: {
        title: 'finance.payment.details.pay.07942',
        subtitle:
            'finance.noor.ali.hassan.booking.bk.20431.mansour.garage.collected',
        actions: [
            {
                label: 'finance.view.garage.entitlement',
                href: '/finance/garage-wallets/mansour',
                variant: 'secondary',
            },
            {
                label: 'finance.view.receipt',
                inactive: true,
            },
        ],
        filters: [],
        stats: [
            {
                label: 'finance.user.payment',
                value: {
                    amount: 5000.0,
                },
                hint: 'finance.card.collected',
            },
            {
                label: 'finance.platform.commission',
                value: {
                    amount: 100.0,
                },
                hint: 'finance.2.of.booking.value',
            },
            {
                label: 'finance.garage.net',
                value: {
                    amount: 4900.0,
                },
                hint: 'finance.held.for.the.garage.not.yet.transferred.to.owner',
            },
        ],
        blocks: [
            {
                kind: 'group',
                blocks: [
                    {
                        kind: 'details',
                        title: 'finance.financial.allocation',
                        rows: [
                            {
                                label: 'finance.booking.value',
                                value: {
                                    amount: 5000.0,
                                },
                            },
                            {
                                label: 'finance.refunded.amount',
                                value: {
                                    amount: 0.0,
                                },
                            },
                            {
                                label: 'finance.platform.commission',
                                value: {
                                    amount: 100.0,
                                },
                            },
                            {
                                label: 'finance.owner.net',
                                value: {
                                    amount: 4900.0,
                                },
                            },
                        ],
                    },
                    {
                        kind: 'details',
                        title: 'finance.transaction.tracking',
                        rows: [
                            {
                                label: 'finance.payment.gateway.reference',
                                value: {
                                    literal: 'GW-604721',
                                },
                            },
                            {
                                label: 'finance.collection.time',
                                value: {
                                    time: '10:32',
                                },
                            },
                            {
                                label: 'finance.receiving.wallet',
                                value: {
                                    text: 'finance.platform.wallet',
                                },
                            },
                            {
                                label: 'finance.applied.plan',
                                value: {
                                    text: 'finance.professional.2',
                                },
                            },
                        ],
                    },
                ],
            },
            {
                kind: 'table',
                title: 'finance.payment.progress',
                columns: [
                    'finance.time',
                    'finance.entry',
                    'finance.amount',
                    'finance.status',
                ],
                rows: [
                    {
                        cells: [
                            {
                                value: {
                                    time: '10:32',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.collection.from.user',
                                },
                            },
                            {
                                value: {
                                    amount: 5000.0,
                                },
                            },
                            {
                                value: {
                                    text: 'finance.collected',
                                },
                                tone: 'success',
                            },
                        ],
                    },
                    {
                        cells: [
                            {
                                value: {
                                    time: '10:32',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.record.platform.commission',
                                },
                            },
                            {
                                value: {
                                    amount: 100.0,
                                },
                            },
                            {
                                value: {
                                    text: 'finance.recorded',
                                },
                                tone: 'success',
                            },
                        ],
                    },
                    {
                        cells: [
                            {
                                value: {
                                    time: '10:32',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.record.mansour.garage.net',
                                },
                            },
                            {
                                value: {
                                    amount: 4900.0,
                                },
                            },
                            {
                                value: {
                                    text: 'finance.awaiting.transfer',
                                },
                                tone: 'warning',
                            },
                        ],
                    },
                ],
                minWidth: '480px',
            },
            {
                kind: 'info',
                title: 'finance.next.step.follow.the.garage.entitlement',
                body: 'finance.of.5.000.iqd.the.platform.share.is.100',
            },
        ],
    },
    wallets: {
        title: 'finance.garage.wallet.directory',
        subtitle:
            'finance.compare.all.garage.balances.open.a.statement.to.view',
        actions: [
            {
                label: 'finance.export.balances',
                inactive: true,
            },
        ],
        filters: [
            'finance.search.garage.name',
            'finance.owner',
            'finance.governorate',
            'finance.wallet.status',
        ],
        stats: [
            {
                label: 'finance.funds.held.for.garages',
                value: {
                    amount: 1475000.0,
                },
                hint: 'finance.batch.closing.balance',
            },
            {
                label: 'finance.available.for.transfer',
                value: {
                    amount: 1200000.0,
                },
                hint: 'finance.net.owner.entitlement',
            },
            {
                label: 'finance.reserved.for.ongoing.transfer',
                value: {
                    amount: 275000.0,
                },
                hint: 'finance.until.transfer.confirmation',
            },
        ],
        blocks: [
            {
                kind: 'table',
                title: 'finance.garage.wallet.balances',
                subtitle:
                    'finance.three.wallets.in.this.batch.balances.exclude.cash.held',
                columns: [
                    'finance.garage.label',
                    'finance.owner.label',
                    'finance.available',
                    'finance.reserved.for.transfer',
                    'finance.total.balance',
                    'finance.status',
                ],
                rows: [
                    {
                        cells: [
                            {
                                value: {
                                    text: 'finance.mansour.garage',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.al.mansour.company',
                                },
                            },
                            {
                                value: {
                                    amount: 620000.0,
                                },
                            },
                            {
                                value: {
                                    amount: 0.0,
                                },
                            },
                            {
                                value: {
                                    amount: 620000.0,
                                },
                            },
                            {
                                value: {
                                    text: 'finance.available.balance',
                                },
                                tone: 'success',
                            },
                        ],
                        href: '/finance/garage-wallets/mansour',
                    },
                    {
                        cells: [
                            {
                                value: {
                                    text: 'finance.karrada.garage',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.al.mansour.company',
                                },
                            },
                            {
                                value: {
                                    amount: 225000.0,
                                },
                            },
                            {
                                value: {
                                    amount: 275000.0,
                                },
                            },
                            {
                                value: {
                                    amount: 500000.0,
                                },
                            },
                            {
                                value: {
                                    text: 'finance.transfer.in.progress',
                                },
                                tone: 'warning',
                            },
                        ],
                    },
                    {
                        cells: [
                            {
                                value: {
                                    text: 'finance.jadriya.garage',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.al.mansour.company',
                                },
                            },
                            {
                                value: {
                                    amount: 355000.0,
                                },
                            },
                            {
                                value: {
                                    amount: 0.0,
                                },
                            },
                            {
                                value: {
                                    amount: 355000.0,
                                },
                            },
                            {
                                value: {
                                    text: 'finance.available.balance',
                                },
                                tone: 'success',
                            },
                        ],
                    },
                ],
                minWidth: '760px',
            },
        ],
    },
    wallet: {
        title: 'finance.mansour.garage.statement',
        subtitle:
            'finance.single.garage.wallet.bookings.and.payouts.through.may.24',
        actions: [
            {
                label: 'finance.request.owner.transfer',
                href: '/finance/garage-wallets/mansour/transfers/create',
            },
            {
                label: 'finance.export.account.statement',
                inactive: true,
            },
        ],
        filters: [],
        stats: [
            {
                label: 'finance.available.funds',
                value: {
                    amount: 620000.0,
                },
                hint: 'finance.may.24.closing.no.reserved.funds',
            },
            {
                label: 'finance.latest.owner.transfer',
                value: {
                    amount: 620000.0,
                },
                hint: 'finance.garage.share.of.st.0708',
            },
            {
                label: 'finance.latest.internal.transfer',
                value: {
                    amount: 50000.0,
                },
                hint: 'finance.outgoing.to.karrada.garage',
            },
        ],
        blocks: [
            {
                kind: 'table',
                title: 'finance.garage.wallet.entries',
                subtitle:
                    'finance.balance.before.the.entries.shown.1.285.100.iqd',
                columns: [
                    'finance.time',
                    'finance.reference',
                    'finance.entry',
                    'finance.credit',
                    'finance.debit',
                    'finance.available.funds',
                ],
                rows: [
                    {
                        cells: [
                            {
                                value: {
                                    time: '10:32',
                                },
                            },
                            {
                                value: {
                                    literal: 'PAY-07942',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.net.booking.bk.20431',
                                },
                            },
                            {
                                value: {
                                    amount: 4900.0,
                                },
                            },
                            {
                                value: {
                                    literal: '—',
                                },
                            },
                            {
                                value: {
                                    amount: 620000.0,
                                },
                            },
                        ],
                        href: '/finance/payments/PAY-07942',
                    },
                    {
                        cells: [
                            {
                                value: {
                                    time: '10:20',
                                },
                            },
                            {
                                value: {
                                    literal: 'ST-0708',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.transfer.garage.share.to.owner',
                                },
                            },
                            {
                                value: {
                                    literal: '—',
                                },
                            },
                            {
                                value: {
                                    amount: 620000.0,
                                },
                            },
                            {
                                value: {
                                    amount: 615100.0,
                                },
                            },
                        ],
                        href: '/finance/transfers/ST-0708',
                    },
                    {
                        cells: [
                            {
                                value: {
                                    time: '09:05',
                                },
                            },
                            {
                                value: {
                                    literal: 'TR-0318',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.internal.transfer.to.karrada',
                                },
                            },
                            {
                                value: {
                                    literal: '—',
                                },
                            },
                            {
                                value: {
                                    amount: 50000.0,
                                },
                            },
                            {
                                value: {
                                    amount: 1235100.0,
                                },
                            },
                        ],
                        href: '/finance/transfers',
                    },
                ],
                minWidth: '760px',
            },
            {
                kind: 'info',
                title: 'finance.payment.and.transfer.reconciliation',
                body: 'finance.entry.pay.07942.added.4.900.iqd.from.booking',
            },
        ],
    },
    walletTransfers: {
        title: 'finance.mansour.garage.transfers',
        subtitle: 'finance.g.001.al.mansour.company.this.garage.s.share',
        actions: [
            {
                label: 'finance.request.owner.transfer',
                href: '/finance/garage-wallets/mansour/transfers/create',
            },
            {
                label: 'finance.export.garage.transfers',
                inactive: true,
            },
        ],
        filters: [
            'finance.search.transfer.reference',
            'finance.period.may.24.25',
            'finance.transfer.type',
            'finance.status.all',
        ],
        stats: [
            {
                label: 'finance.transferred.to.owner',
                value: {
                    amount: 620000.0,
                },
                hint: 'finance.mansour.garage.share.of.st.0708',
            },
            {
                label: 'finance.reserved.for.owner',
                value: {
                    amount: 100000.0,
                },
                hint: 'finance.st.0712.processing',
            },
            {
                label: 'finance.wallet.transfer',
                value: {
                    amount: 50000.0,
                },
                hint: 'finance.outgoing.to.karrada.garage',
            },
        ],
        blocks: [
            {
                kind: 'table',
                title: 'finance.transfer.history.for.this.garage',
                columns: [
                    'finance.reference',
                    'finance.transfer.type.label',
                    'finance.beneficiary',
                    'finance.garage.share',
                    'finance.date.and.time',
                    'finance.status',
                ],
                rows: [
                    {
                        cells: [
                            {
                                value: {
                                    literal: 'ST-0712',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.owner.payout',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.al.mansour.company.4215',
                                },
                            },
                            {
                                value: {
                                    amount: 100000.0,
                                },
                            },
                            {
                                value: {
                                    text: 'finance.may.25.09.20',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.awaiting.bank.confirmation',
                                },
                                tone: 'warning',
                            },
                        ],
                        href: '/finance/transfers',
                    },
                    {
                        cells: [
                            {
                                value: {
                                    literal: 'ST-0708',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.owner.payout',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.al.mansour.company',
                                },
                            },
                            {
                                value: {
                                    amount: 620000.0,
                                },
                            },
                            {
                                value: {
                                    text: 'finance.may.24.10.20',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.completed',
                                },
                                tone: 'success',
                            },
                        ],
                        href: '/finance/transfers/ST-0708',
                    },
                    {
                        cells: [
                            {
                                value: {
                                    literal: 'TR-0318',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.wallet.transfer',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.karrada.garage.wallet',
                                },
                            },
                            {
                                value: {
                                    amount: 50000.0,
                                },
                            },
                            {
                                value: {
                                    text: 'finance.may.24.09.05',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.completed.internal',
                                },
                                tone: 'success',
                            },
                        ],
                        href: '/finance/transfers',
                    },
                ],
                minWidth: '760px',
            },
            {
                kind: 'info',
                title: 'finance.garage.share.not.the.combined.batch.amount',
                body: 'finance.mansour.garage.s.share.of.st.0708.is.620',
            },
        ],
    },
} satisfies Record<string, FinanceScreen>;

export type FinanceScreenName = keyof typeof financeScreens;
