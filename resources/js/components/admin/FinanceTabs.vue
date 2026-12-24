<script setup lang="ts">
import { computed } from 'vue';
import TabNav from '@/components/admin/TabNav.vue';
import { useI18n } from '@/i18n';
import type { FinanceScreenName } from '@/mocks/finance';
import { overview, platformWallet } from '@/routes/finance';
import { index as payments } from '@/routes/finance/payments';
import { index as transfers } from '@/routes/finance/transfers';
import {
    index as wallets,
    transfers as walletTransfers,
} from '@/routes/finance/wallets';
import { index as subscriptions } from '@/routes/subscriptions';

const props = defineProps<{ screen: FinanceScreenName | 'transferFlow' }>();
const { t } = useI18n();
const tabs = computed(() => [
    {
        label: t('finance.financial.overview'),
        href: overview(),
        active: ['overview', 'revenue'].includes(props.screen),
    },
    {
        label: t('finance.platform.wallet'),
        href: platformWallet(),
        active: props.screen === 'platform',
    },
    {
        label: t('finance.user.payments'),
        href: payments(),
        active: ['payments', 'payment'].includes(props.screen),
    },
    {
        label: t('finance.transfers'),
        href: ['wallet', 'walletTransfers', 'transferFlow'].includes(
            props.screen,
        )
            ? walletTransfers('mansour')
            : transfers(),
        active: [
            'walletTransfers',
            'transfers',
            'transfer',
            'transferFlow',
        ].includes(props.screen),
    },
    {
        label: t('finance.garage.wallets'),
        href: wallets(),
        active: ['wallets', 'wallet'].includes(props.screen),
    },
    { label: t('finance.subscriptions'), href: subscriptions(), active: false },
]);
</script>

<template>
    <TabNav :items="tabs" :label="t('nav.finance')" />
</template>
