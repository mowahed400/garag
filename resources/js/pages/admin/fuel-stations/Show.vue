<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import { computed } from 'vue';
import AdminButton from '@/components/admin/AdminButton.vue';
import DataTable from '@/components/admin/DataTable.vue';
import DetailCard from '@/components/admin/DetailCard.vue';
import PageHeader from '@/components/admin/PageHeader.vue';
import SectionCard from '@/components/admin/SectionCard.vue';
import StatusBadge from '@/components/admin/StatusBadge.vue';
import { useFuelStationText } from '@/composables/useFuelStationText';
import { useI18n } from '@/i18n';
import {
    fuelLabel,
    fuelStations,
    stationGovernorates,
} from '@/mocks/fuelStations';
import type { StationSlug } from '@/mocks/fuelStations';
import { DAYS } from '@/mocks/garages';
import { create } from '@/routes/fuel-stations';

/**
 * Fuel station details (Figma 31:2184): designed for the Mansour station; the other
 * stations use the same template with their own data.
 */
const props = defineProps<{ station: StationSlug }>();

defineOptions({
    layout: { breadcrumbs: ['nav.fuelStations', 'fuel.details'] },
});

const { t, tl, time } = useI18n();
const { todayStatus } = useFuelStationText();

const station = computed(() =>
    fuelStations.find((row) => row.slug === props.station)!,
);
const governorate = computed(() =>
    tl(stationGovernorates[station.value.governorate]),
);

const infoRows = computed(() => [
    { label: t('fuel.details.name'), value: tl(station.value.name) },
    {
        label: t('fuel.details.region'),
        value: `${governorate.value} · ${tl(station.value.area)}`,
    },
    { label: t('fuel.details.address'), value: tl(station.value.address) },
    { label: t('fuel.details.today'), value: todayStatus(station.value) },
]);

const fuelRows = computed(() =>
    station.value.fuels.map((fuel) => ({
        label: t(fuelLabel[fuel]),
        value: t('fuel.available'),
    })),
);

const hourColumns = computed(() => [
    { key: 'day', label: t('fuel.hours.day'), emphasis: true },
    { key: 'status', label: t('fuel.hours.status') },
    { key: 'open', label: t('fuel.hours.open') },
    { key: 'close', label: t('fuel.hours.close') },
]);

const hourRows = computed(() =>
    station.value.hours.map((day, index) => ({
        day: t(DAYS[index]),
        mode: day.mode,
        open: day.mode === 'open' ? time(day.open) : t('common.dash'),
        close: day.mode === 'open' ? time(day.close) : t('common.dash'),
    })),
);
</script>

<template>
    <Head :title="tl(station.name)" />

    <PageHeader
        :title="tl(station.name)"
        :subtitle="
            t('fuel.details.subtitle', {
                id: station.id,
                governorate,
                area: tl(station.area),
            })
        "
    >
        <!-- Edit station: the add-fuel-station form, prefilled -->
        <template #actions>
            <AdminButton :href="create({ query: { station: station.slug } })">
                {{ t('fuel.edit') }}
            </AdminButton>
        </template>
    </PageHeader>

    <!-- Identity and fuel -->
    <div class="grid items-start gap-3 lg:grid-cols-2">
        <DetailCard
            :title="t('fuel.details.info')"
            :rows="infoRows"
            value-style="strong"
        />
        <DetailCard
            :title="t('fuel.details.fuels')"
            :rows="fuelRows"
            value-style="strong"
        />
    </div>

    <SectionCard :title="t('fuel.hours.title')" dense>
        <DataTable
            :columns="hourColumns"
            :rows="hourRows"
            compact
            min-width="520px"
        >
            <template #cell-status="{ row }">
                <StatusBadge
                    :label="
                        t(
                            row.mode === 'closed'
                                ? 'fuel.day.closed'
                                : row.mode === 'allDay'
                                  ? 'fuel.day.allDay'
                                  : 'fuel.day.working',
                        )
                    "
                    :tone="row.mode === 'closed' ? 'danger' : 'success'"
                />
            </template>
        </DataTable>
    </SectionCard>
</template>
