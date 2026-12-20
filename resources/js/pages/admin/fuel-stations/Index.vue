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
import { useFuelStationText } from '@/composables/useFuelStationText';
import { useI18n } from '@/i18n';
import { DAYS } from '@/mocks/garages';
import { fuelStations, isOpenAt, PREVIEW } from '@/mocks/fuelStations';
import { create, show } from '@/routes/fuel-stations';

/**
 * Fuel stations (Figma 31:1988). The design titles the page
 * "Fuel stations directory" (kept as designed). Rows open station details.
 */
defineOptions({ layout: { breadcrumbs: ['nav.fuelStations'] } });

const { t, tl, n, time } = useI18n();
const { fuelList, todayHours, listAddress } = useFuelStationText();

const openCount = fuelStations.filter((s) => isOpenAt(s.hours)).length;
const previewDay = computed(() => t(DAYS[PREVIEW.day]));

const columns = computed(() => [
    { key: 'name', label: t('fuel.col.name'), emphasis: true },
    { key: 'address', label: t('fuel.col.address') },
    { key: 'fuels', label: t('fuel.col.fuels') },
    { key: 'today', label: t('fuel.col.today') },
    { key: 'status', label: t('fuel.col.status') },
]);

const rows = computed(() =>
    fuelStations.map((station) => ({
        slug: station.slug,
        name: tl(station.name),
        address: listAddress(station),
        fuels: fuelList(station.fuels, true),
        today: todayHours(station),
        open: isOpenAt(station.hours),
    })),
);
</script>

<template>
    <Head :title="t('fuel.title')" />

    <PageHeader :title="t('fuel.title')" :subtitle="t('fuel.subtitle')">
        <template #actions>
            <AdminButton :href="create()">{{ t('fuel.add') }}</AdminButton>
        </template>
    </PageHeader>

    <FilterBar>
        <FilterSearch :placeholder="t('fuel.filter.search')" />
        <FilterChip :label="t('fuel.filter.governorate')" dropdown />
        <FilterChip :label="t('fuel.filter.fuel')" dropdown />
        <FilterChip :label="t('fuel.filter.status')" dropdown />
    </FilterBar>

    <!-- Directory summary -->
    <StatGrid :columns="3">
        <StatCard
            dark
            :label="t('fuel.kpi.registered')"
            :value="n(fuelStations.length)"
            :hint="t('fuel.kpi.registeredHint')"
        />
        <StatCard
            :label="t('fuel.kpi.openNow')"
            :value="n(openCount)"
            :hint="
                t('fuel.dayTime', {
                    day: previewDay,
                    time: time(PREVIEW.time),
                })
            "
        />
        <StatCard
            :label="t('fuel.kpi.closed')"
            :value="n(fuelStations.length - openCount)"
            :hint="t('fuel.kpi.closedHint')"
        />
    </StatGrid>

    <SectionCard :title="t('fuel.table.title')">
        <DataTable
            roomy
            :columns="columns"
            :rows="rows"
            row-key="slug"
            min-width="760px"
            :row-href="(row) => show(row.slug)"
        >
            <template #cell-status="{ row }">
                <StatusBadge
                    :label="
                        t(row.open ? 'fuel.status.open' : 'fuel.status.closed')
                    "
                    :tone="row.open ? 'success' : 'danger'"
                />
            </template>
        </DataTable>
    </SectionCard>

    <!-- Preview moment -->
    <p
        class="self-start rounded-control border border-line bg-white px-[15px] py-[9px] text-control font-bold text-ink"
    >
        {{
            t('fuel.preview', {
                day: previewDay,
                time: time(PREVIEW.time),
            })
        }}
    </p>
</template>
