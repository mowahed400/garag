<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import { computed } from 'vue';
import AdminButton from '@/components/admin/AdminButton.vue';
import BarChart from '@/components/admin/BarChart.vue';
import DataTable from '@/components/admin/DataTable.vue';
import FilterBar from '@/components/admin/FilterBar.vue';
import FilterChip from '@/components/admin/FilterChip.vue';
import PageHeader from '@/components/admin/PageHeader.vue';
import SectionCard from '@/components/admin/SectionCard.vue';
import StatCard from '@/components/admin/StatCard.vue';
import StatGrid from '@/components/admin/StatGrid.vue';
import { useI18n } from '@/i18n';
import {
    analyticsKpis as kpi,
    analyticsPeriod as period,
    governorateIndicators,
    signupsByDay,
    signupsByGovernorate,
} from '@/mocks/analytics';

// Platform analytics (Figma 23:873)
defineOptions({ layout: { breadcrumbs: ['nav.analytics'] } });

const { t, tl, n, date } = useI18n();

const byGovernorate = computed(() =>
    signupsByGovernorate.map((row) => ({
        label: tl(row.governorate),
        value: row.count,
        display: n(row.count),
    })),
);

const byDay = computed(() =>
    signupsByDay.map((day) => ({
        label: date(day.date, { day: 'numeric', month: 'long' }),
        value: day.count,
        display: n(day.count),
    })),
);

const columns = computed(() => [
    {
        key: 'governorate',
        label: t('analytics.table.governorate'),
        emphasis: true,
    },
    { key: 'activeGarages', label: t('analytics.table.activeGarages') },
    { key: 'occupancy', label: t('analytics.table.occupancy') },
    { key: 'income', label: t('analytics.table.income') },
]);

const rows = computed(() =>
    governorateIndicators.map((row) => ({
        governorate: tl(row.governorate),
        activeGarages: n(row.activeGarages),
        occupancy: t('unit.percent', { value: row.occupancyPercent }),
        income: t('unit.millionIqd', { value: row.incomeMillions }),
    })),
);
</script>

<template>
    <Head :title="t('nav.analytics')" />

    <PageHeader :title="t('nav.analytics')" :subtitle="t('analytics.subtitle')">
        <template #actions>
            <AdminButton inactive>{{ t('analytics.export') }}</AdminButton>
        </template>
    </PageHeader>

    <FilterBar>
        <FilterChip :label="t('filter.from', { date: date(period.from) })" />
        <FilterChip :label="t('filter.to', { date: date(period.to) })" />
        <FilterChip :label="t('filter.governorateAll')" dropdown />
        <FilterChip :label="t('filter.groupingDaily')" dropdown />
        <FilterChip :label="t('filter.sourceAll')" dropdown />
    </FilterBar>

    <StatGrid>
        <StatCard
            dark
            :label="t('analytics.kpi.signups')"
            :value="n(kpi.signups)"
            :hint="t('analytics.kpi.signupsHint')"
        />
        <StatCard
            :label="t('analytics.kpi.garagesAdded')"
            :value="n(kpi.garagesAdded)"
            :hint="
                t('analytics.kpi.garagesAddedHint', {
                    count: kpi.garagesRecentlyApproved,
                })
            "
        />
        <StatCard
            :label="t('analytics.kpi.occupancy')"
            :value="t('unit.percent', { value: kpi.occupancyPercent })"
            :hint="t('analytics.kpi.occupancyHint')"
        />
        <StatCard
            :label="t('analytics.kpi.income')"
            :value="t('unit.million', { value: kpi.operatingIncomeMillions })"
            :hint="t('analytics.kpi.incomeHint')"
        />
    </StatGrid>

    <!-- Sign-up analysis -->
    <div class="grid gap-3 xl:grid-cols-2">
        <SectionCard
            :title="t('analytics.byGovernorate.title')"
            :subtitle="t('analytics.byGovernorate.subtitle')"
        >
            <BarChart
                :bars="byGovernorate"
                :max-height="113"
                :unit="t('analytics.newAccounts')"
            />
        </SectionCard>
        <SectionCard
            :title="t('analytics.byDay.title')"
            :subtitle="t('analytics.byDay.subtitle')"
        >
            <BarChart
                :bars="byDay"
                :max-height="113"
                :unit="t('analytics.newAccounts')"
            />
        </SectionCard>
    </div>

    <SectionCard :title="t('analytics.table.title')" dense>
        <DataTable :columns="columns" :rows="rows" />
    </SectionCard>
</template>
