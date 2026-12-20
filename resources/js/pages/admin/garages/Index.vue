<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import { computed } from 'vue';
import AdminButton from '@/components/admin/AdminButton.vue';
import DataTable from '@/components/admin/DataTable.vue';
import FilterBar from '@/components/admin/FilterBar.vue';
import FilterChip from '@/components/admin/FilterChip.vue';
import FilterSearch from '@/components/admin/FilterSearch.vue';
import PageHeader from '@/components/admin/PageHeader.vue';
import SectionCard from '@/components/admin/SectionCard.vue';
import StatCard from '@/components/admin/StatCard.vue';
import StatGrid from '@/components/admin/StatGrid.vue';
import StatusBadge from '@/components/admin/StatusBadge.vue';
import { useI18n } from '@/i18n';
import { planLabel } from '@/mocks/companies';
import {
    garageDirectory,
    garagesKpis as kpi,
    garageStatus,
} from '@/mocks/garages';
import { create, profile, show } from '@/routes/garages';

// Garages (Figma 23:1306): row 1 → garage details, rows 2–5 → garage profile
defineOptions({ layout: { breadcrumbs: ['nav.garages'] } });

const { t, tl, n, money } = useI18n();

const columns = computed(() => [
    { key: 'name', label: t('garages.table.garage'), emphasis: true },
    { key: 'owner', label: t('garages.table.owner') },
    { key: 'occupancy', label: t('garages.table.occupancy') },
    { key: 'today', label: t('garages.table.today') },
    { key: 'plan', label: t('garages.table.plan') },
    { key: 'status', label: t('garages.table.status') },
]);

const rows = computed(() =>
    garageDirectory.map((garage) => ({
        slug: garage.slug,
        name: tl(garage.name),
        owner: `${tl(garage.owner)} · ${tl(garage.governorate)}`,
        occupancy: t('unit.ratio', {
            value: garage.occupied,
            total: garage.capacity,
        }),
        today:
            garage.todayIncome === null
                ? t('common.dash')
                : money(garage.todayIncome),
        plan: t(planLabel[garage.plan]),
        status: garageStatus[garage.status],
    })),
);
</script>

<template>
    <Head :title="t('nav.garages')" />

    <PageHeader :title="t('nav.garages')" :subtitle="t('garages.subtitle')">
        <template #actions>
            <AdminButton :href="create()">{{ t('garages.add') }}</AdminButton>
        </template>
    </PageHeader>

    <FilterBar>
        <FilterSearch :placeholder="t('garages.filter.search')" />
        <FilterChip :label="t('filter.allGovernorates')" dropdown />
        <FilterChip :label="t('garages.filter.statuses')" dropdown />
        <FilterChip :label="t('garages.filter.plans')" dropdown />
    </FilterBar>

    <StatGrid>
        <StatCard
            dark
            :label="t('garages.kpi.registered')"
            :value="n(kpi.registered)"
            :hint="t('garages.kpi.registeredHint')"
        />
        <StatCard
            :label="t('garages.kpi.operating')"
            :value="n(kpi.operating)"
            :hint="t('garages.kpi.operatingHint')"
        />
        <StatCard
            :label="t('garages.kpi.pending')"
            :value="n(kpi.pending)"
            :hint="t('garages.kpi.pendingHint')"
        />
        <StatCard
            :label="t('garages.kpi.suspended')"
            :value="n(kpi.suspended)"
            :hint="t('garages.kpi.suspendedHint')"
        />
    </StatGrid>

    <SectionCard :title="t('garages.table.title')" dense>
        <DataTable
            :columns="columns"
            :rows="rows"
            row-key="slug"
            min-width="760px"
            :row-href="
                (row) =>
                    row.slug === 'mansour' ? show(row.slug) : profile(row.slug)
            "
        >
            <template #cell-status="{ row }">
                <StatusBadge
                    :label="t(row.status.label)"
                    :tone="row.status.tone"
                />
            </template>
        </DataTable>
    </SectionCard>
</template>
