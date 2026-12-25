<script setup lang="ts">
import { Head, setLayoutProps } from '@inertiajs/vue3';
import { computed, watchEffect } from 'vue';
import AdminButton from '@/components/admin/AdminButton.vue';
import BranchesCard from '@/components/admin/BranchesCard.vue';
import DetailCard from '@/components/admin/DetailCard.vue';
import MapPreview from '@/components/admin/MapPreview.vue';
import PageHeader from '@/components/admin/PageHeader.vue';
import SectionCard from '@/components/admin/SectionCard.vue';
import WeekHoursCard from '@/components/admin/WeekHoursCard.vue';
import { useI18n } from '@/i18n';
import { garageProfiles, garageStatus } from '@/mocks/garages';
import { create } from '@/routes/garages';

/**
 * Garage profile of Karrada / Jadriya / Shatt / Nahr (Figma 25:5097, 25:5342,
 * 25:5587, 25:5826): one template, four data variants. No tabs.
 */
const props = defineProps<{ garage: keyof typeof garageProfiles }>();

const { t, tl } = useI18n();

const garage = computed(() => garageProfiles[props.garage]);

watchEffect(() =>
    setLayoutProps({ breadcrumbs: ['nav.garages', garage.value.name] }),
);

const profileRows = computed(() => {
    const p = garage.value.profile;

    return [
        {
            label: t('garage.profile.status'),
            value: t(garageStatus[p.status].label),
        },
        {
            label: t('garage.profile.capacity'),
            value: t('garage.spots', { count: p.capacity }),
        },
        {
            label: t('garage.profile.inside'),
            value: t('garage.vehiclesCount', { count: p.inside }),
        },
        {
            label: t('garage.profile.available'),
            value: t('garage.spots', { count: p.available }),
        },
        {
            label: t('garage.profile.floors'),
            value:
                p.floors === 1
                    ? t('garage.floors.one')
                    : t('garage.floors.many', { count: p.floors }),
        },
        { label: t('garage.profile.manager'), value: tl(p.manager) },
    ];
});

const equipmentRows = computed(() => {
    const e = garage.value.equipment;
    const row = (label: string, on: boolean) => ({
        label,
        value: on ? t('common.yes') : t('common.no'),
        tone: on ? undefined : ('danger' as const),
    });

    return [
        row(t('garage.equipment.covered'), e.covered),
        row(t('garage.equipment.cctv'), e.cctv),
        row(t('garage.equipment.insurance'), e.insurance),
        row(t('garage.equipment.ev'), e.ev),
    ];
});
</script>

<template>
    <Head :title="tl(garage.name)" />

    <PageHeader
        :title="tl(garage.name)"
        :subtitle="`${tl(garage.owner)} · ${tl(garage.address)}`"
    >
        <!-- Edit garage: the Add garage wizard, prefilled -->
        <template #actions>
            <AdminButton :href="create({ query: { garage: props.garage } })">
                {{ t('garage.edit') }}
            </AdminButton>
        </template>
    </PageHeader>

    <!-- Garage photo and details: photo · map · profile -->
    <div class="grid items-start gap-3 md:grid-cols-2 xl:grid-cols-3">
        <SectionCard
            :title="t('garage.photo')"
            :subtitle="t(garage.photoCaption)"
            large-subtitle
        >
            <img
                :src="garage.photo"
                :alt="tl(garage.name)"
                class="h-40 w-full rounded-chip object-cover"
            />
        </SectionCard>

        <SectionCard
            :title="t('garage.map')"
            :subtitle="tl(garage.mapAddress)"
            large-subtitle
        >
            <MapPreview :label="tl(garage.mapLabel)" />
            <p class="text-body font-medium text-ink-muted">
                {{ t(garage.mapNote) }}
            </p>
        </SectionCard>

        <SectionCard class="md:col-span-2 xl:col-span-1">
            <DetailCard
                :title="t('garage.profile')"
                :rows="profileRows"
                value-style="plain"
                bare
            />
            <DetailCard
                :title="t('garage.equipment')"
                :rows="equipmentRows"
                value-style="plain"
                bare
                class="mt-2"
            />
        </SectionCard>
    </div>

    <WeekHoursCard :hours="garage.hours" :note="garage.hoursNote" />
    <BranchesCard :owner="garage.owner" :branches="garage.branches" />
</template>
