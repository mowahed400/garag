import type { FinanceScreen } from '@/types/finance';

// Historical transfer snapshots from Figma 27:4625 and 27:4786.
export const transferScreens = {
    transfers: {
        title: 'transfer.title',
        subtitle: 'transfer.subtitle',
        actions: [
            {
                label: 'transfer.export',
                inactive: true,
            },
        ],
        filters: [
            'finance.reconciliation.batch.may.24.2025',
            'finance.transfer.type',
            'transfer.filterSource',
            'finance.status.label',
        ],
        stats: [
            {
                label: 'transfer.completedExternal',
                value: {
                    amount: 6855000.0,
                },
                hint: 'transfer.withinBatch',
            },
            {
                label: 'finance.transfer.in.progress',
                value: {
                    amount: 275000.0,
                },
                hint: 'transfer.karradaReserved',
            },
            {
                label: 'finance.latest.internal.transfer',
                value: {
                    amount: 50000.0,
                },
                hint: 'transfer.fromMansour',
            },
        ],
        blocks: [
            {
                kind: 'table',
                title: 'finance.recent.transfers',
                columns: [
                    'finance.reference',
                    'transfer.from',
                    'transfer.to',
                    'finance.amount',
                    'finance.time',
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
                                    text: 'finance.platform.wallet',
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
                                    time: '10:20',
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
                                    text: 'finance.platform.wallet',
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
                                    time: '10:12',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.transferring',
                                },
                                tone: 'warning',
                            },
                        ],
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
                                    text: 'transfer.mansourWallet',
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
                                    time: '09:05',
                                },
                            },
                            {
                                value: {
                                    text: 'finance.completed.internal',
                                },
                                tone: 'success',
                            },
                        ],
                    },
                ],
                minWidth: '760px',
            },
            {
                kind: 'info',
                title: 'transfer.internalTitle',
                body: 'transfer.internalBody',
            },
        ],
    },
    transfer: {
        title: 'transfer.detailTitle',
        subtitle: 'transfer.detailSubtitle',
        actions: [
            {
                label: 'transfer.download',
                inactive: true,
            },
        ],
        filters: [],
        stats: [
            {
                label: 'transfer.netTransfer',
                value: {
                    amount: 1240000.0,
                },
                hint: 'transfer.confirmedDate',
            },
            {
                label: 'finance.beneficiary',
                value: {
                    text: 'finance.al.mansour.company',
                },
                hint: 'transfer.accountHint',
            },
            {
                label: 'transfer.bankReference',
                value: {
                    literal: 'BANK-45281',
                },
                hint: 'transfer.confirmedTime',
            },
        ],
        blocks: [
            {
                kind: 'group',
                blocks: [
                    {
                        kind: 'details',
                        title: 'transfer.transferData',
                        rows: [
                            {
                                label: 'finance.source',
                                value: {
                                    text: 'transfer.ownerFunds',
                                },
                            },
                            {
                                label: 'finance.destination',
                                value: {
                                    text: 'transfer.ownerAccount',
                                },
                            },
                            {
                                label: 'transfer.reconciliationStatus',
                                value: {
                                    text: 'transfer.reconciled',
                                },
                            },
                            {
                                label: 'transfer.bankFees',
                                value: {
                                    amount: 0.0,
                                },
                            },
                        ],
                    },
                    {
                        kind: 'details',
                        title: 'transfer.netPerGarage',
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
                                    amount: 370000.0,
                                },
                            },
                            {
                                label: 'finance.jadriya.garage',
                                value: {
                                    amount: 250000.0,
                                },
                            },
                            {
                                label: 'transfer.totalTransfer',
                                value: {
                                    amount: 1240000.0,
                                },
                            },
                        ],
                    },
                ],
            },
            {
                kind: 'table',
                title: 'transfer.audit',
                columns: ['finance.time', 'transfer.action', 'finance.status'],
                rows: [
                    {
                        cells: [
                            {
                                value: {
                                    time: '10:00',
                                },
                            },
                            {
                                value: {
                                    text: 'transfer.prepareStatement',
                                },
                            },
                            {
                                value: {
                                    text: 'transfer.done',
                                },
                                tone: 'success',
                            },
                        ],
                    },
                    {
                        cells: [
                            {
                                value: {
                                    time: '10:05',
                                },
                            },
                            {
                                value: {
                                    text: 'transfer.approvePayout',
                                },
                            },
                            {
                                value: {
                                    text: 'transfer.done',
                                },
                                tone: 'success',
                            },
                        ],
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
                                    text: 'transfer.confirmBankEntry',
                                },
                            },
                            {
                                value: {
                                    text: 'transfer.matched',
                                },
                                tone: 'success',
                            },
                        ],
                    },
                ],
                minWidth: '480px',
            },
        ],
    },
} satisfies Record<string, FinanceScreen>;
