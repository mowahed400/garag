<script setup lang="ts">
import { Head, Link, setLayoutProps } from '@inertiajs/vue3';
import { computed, watchEffect } from 'vue';
import AdminButton from '@/components/admin/AdminButton.vue';
import FinanceBlock from '@/components/admin/FinanceBlock.vue';
import FinanceTabs from '@/components/admin/FinanceTabs.vue';
import FilterBar from '@/components/admin/FilterBar.vue';
import FilterChip from '@/components/admin/FilterChip.vue';
import PageHeader from '@/components/admin/PageHeader.vue';
import StatCard from '@/components/admin/StatCard.vue';
import StatGrid from '@/components/admin/StatGrid.vue';
import { useFinanceFormat } from '@/composables/useFinanceFormat';
import { useI18n } from '@/i18n';
import { financeScreens } from '@/mocks/finance';
import type { BreadcrumbPart } from '@/layouts/AdminLayout.vue';
import type { FinanceScreenName } from '@/mocks/finance';
import { revenue } from '@/routes/finance';
import type { FinanceScreen } from '@/types/finance';

const props = defineProps<{ screen: FinanceScreenName }>();
const { t } = useI18n();
const { format } = useFinanceFormat();
const page = computed<FinanceScreen>(() => financeScreens[props.screen]);

// Breadcrumbs as in Figma; some are shorter than the page title.
const financials = { ar: 'الماليات', en: 'Financials' };
const crumbs: Record<FinanceScreenName, BreadcrumbPart[]> = {
    overview: ['nav.finance'],
    revenue: [
        financials,
        { ar: 'إيراد المنصة والعمولات', en: 'Platform revenue & commissions' },
    ],
    platform: [financials, { ar: 'محفظة المنصة', en: 'Platform wallet' }],
    payments: [
        financials,
        { ar: 'دفعات المستخدمين الإلكترونية', en: 'Electronic user payments' },
    ],
    payment: [
        financials,
        { ar: 'تفاصيل دفعة المستخدم', en: 'User payment details' },
    ],
    wallets: [financials, 'finance.garage.wallets'],
    wallet: [
        financials,
        {
            ar: 'كشف محفظة كراج المنصور',
            en: 'Mansour garage wallet statement',
        },
    ],
    walletTransfers: [
        'finance.garage.wallets',
        'finance.mansour.garage',
        'finance.transfers',
    ],
    transfers: [
        financials,
        {
            ar: 'التحويلات وتسويات الملاك',
            en: 'Transfers & owner settlements',
        },
    ],
    transfer: [financials, { ar: 'تفاصيل التحويل', en: 'Transfer details' }],
};
watchEffect(() => setLayoutProps({ breadcrumbs: crumbs[props.screen] }));
</script>

<template>
    <Head :title="t(page.title)" />
    <PageHeader :title="t(page.title)" :subtitle="t(page.subtitle)">
        <template #actions>
            <AdminButton
                v-for="(action, index) in page.actions"
                :key="action.label"
                :href="action.href"
                :inactive="action.inactive"
                :variant="
                    action.variant ??
                    (index === page.actions.length - 1 ? 'primary' : 'soft')
                "
                >{{ t(action.label) }}</AdminButton
            >
        </template>
    </PageHeader>
    <FinanceTabs :screen="screen" />
    <FilterBar v-if="page.filters.length">
        <FilterChip
            v-for="filter in page.filters"
            :key="filter"
            :label="t(filter)"
        />
    </FilterBar>
    <StatGrid :columns="page.stats.length === 3 ? 3 : 4">
        <component
            :is="screen === 'overview' && index === 0 ? Link : 'div'"
            v-for="(stat, index) in page.stats"
            :key="stat.label"
            :href="screen === 'overview' && index === 0 ? revenue() : undefined"
            class="min-w-0 rounded-stat focus-visible:outline-2 focus-visible:outline-brand"
        >
            <StatCard
                :label="t(stat.label)"
                :value="format(stat.value)"
                :hint="t(stat.hint)"
                :dark="index === 0"
                class="h-full"
            />
        </component>
    </StatGrid>
    <FinanceBlock
        v-for="(block, index) in page.blocks"
        :key="`${screen}-${index}`"
        :block="block"
    />
</template>
