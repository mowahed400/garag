<script setup lang="ts">
import { computed } from 'vue';
import { toast } from 'vue-sonner';
import AdminButton from '@/components/admin/AdminButton.vue';
import InfoBox from '@/components/admin/InfoBox.vue';
import SectionCard from '@/components/admin/SectionCard.vue';
import { useGarageWizard } from '@/composables/useGarageWizard';
import { useI18n } from '@/i18n';
import { governorates } from '@/mocks/common';
import { owners, planDetails, planLabel } from '@/mocks/companies';
import { EQUIPMENT_KEYS, garageManagers, garageStatus } from '@/mocks/garages';
import type { GarageSlug } from '@/mocks/garages';
import { plan } from '@/routes/garages/create';

/** Step 3 · Review (Figma 25:2361): read-only summary of steps 1–2. */
const props = defineProps<{ garage: GarageSlug | null }>();

const { t, tl, money, locale } = useI18n();
const { draft, query } = useGarageWizard(props.garage, locale.value);

const dash = () => t('common.dash');

/** Arabic floor counts: one floor (singular) / two floors (dual) / 3–10 floors (plural) / 11+ floors (accusative singular). */
function floorsText(count: number): string {
    if (count === 1) {
        return t('garageWizard.floors.one');
    }

    if (count === 2) {
        return t('garageWizard.floors.two');
    }

    return t(
        count <= 10 ? 'garageWizard.floors.few' : 'garageWizard.floors.many',
        { count },
    );
}

const capacity = computed(() => {
    const parts = [];

    if (draft.spots) {
        parts.push(t('garage.spots', { count: Number(draft.spots) }));
    }

    if (draft.floors) {
        parts.push(floorsText(Number(draft.floors)));
    }

    return parts.length ? parts.join(' · ') : dash();
});

const detailRows = computed(() => [
    { label: t('garageWizard.review.name'), value: draft.name || dash() },
    {
        label: t('garageWizard.review.siteType'),
        value: draft.siteType
            ? t(`garageWizard.siteType.${draft.siteType}`)
            : dash(),
    },
    {
        label: t('garageWizard.review.owner'),
        value: draft.owner ? tl(owners[draft.owner]) : dash(),
    },
    {
        label: t('garageWizard.review.governorate'),
        value: draft.governorate ? tl(governorates[draft.governorate]) : dash(),
    },
    {
        label: t('garageWizard.review.location'),
        value: draft.address || dash(),
    },
    { label: t('garageWizard.review.capacity'), value: capacity.value },
    {
        label: t('garageWizard.review.manager'),
        value: draft.manager ? tl(garageManagers[draft.manager]) : dash(),
    },
    {
        label: t('garageWizard.review.status'),
        value: t(garageStatus[draft.status].label),
    },
]);

const equipmentRows = computed(() =>
    EQUIPMENT_KEYS.map((key) => ({
        label: t(`garageWizard.equipment.${key}`),
        value: t(
            draft.equipment[key]
                ? 'garageWizard.review.included'
                : 'garageWizard.review.notIncluded',
        ),
    })),
);

const summaryCards = computed(() => [
    {
        title: t('garageWizard.review.details', { n: 1 }),
        rows: detailRows.value,
    },
    {
        title: t('garageWizard.review.equipment', { n: 2 }),
        rows: equipmentRows.value,
    },
]);

const planTiles = computed(() => {
    const details = planDetails[draft.plan];

    return [
        {
            label: t('garageWizard.review.planName'),
            value: t('garageWizard.plan.option', {
                plan: t(planLabel[draft.plan]),
                cap: details.cap,
            }),
        },
        {
            label: t('garageWizard.review.cycle'),
            value: t(`garageWizard.cycle.${draft.billing}`),
        },
        {
            label: t('garageWizard.review.monthly'),
            value: money(details.monthlyFee),
        },
        {
            label: t('garageWizard.review.commission'),
            value: t('unit.percent', { value: details.commissionRate }),
        },
    ];
});

const submit = () => toast.success(t('garageWizard.toast.submitted'));
</script>

<template>
    <!-- Request summary: garage details · equipment -->
    <div class="grid items-start gap-3 lg:grid-cols-2">
        <SectionCard
            v-for="card in summaryCards"
            :key="card.title"
            :title="card.title"
        >
            <!-- label at the start, value at the end (16px rows, 8px apart) -->
            <dl class="flex flex-col gap-2">
                <div
                    v-for="row in card.rows"
                    :key="row.label"
                    class="flex items-baseline gap-3"
                >
                    <dt
                        class="min-w-0 flex-1 text-body font-medium text-ink-muted"
                    >
                        {{ row.label }}
                    </dt>
                    <dd
                        class="min-w-0 flex-1 text-end text-body font-medium text-ink"
                    >
                        {{ row.value }}
                    </dd>
                </div>
            </dl>
        </SectionCard>
    </div>

    <SectionCard :title="t('garageWizard.review.plan', { n: 3 })">
        <dl class="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
            <div
                v-for="tile in planTiles"
                :key="tile.label"
                class="flex flex-col gap-[5px] rounded-chip bg-canvas p-2.5"
            >
                <dt class="text-body font-medium text-ink-muted">
                    {{ tile.label }}
                </dt>
                <dd class="text-control font-medium text-ink">
                    {{ tile.value }}
                </dd>
            </div>
        </dl>
    </SectionCard>

    <InfoBox
        compact
        :title="t('garageWizard.afterSubmit')"
        :body="t('garageWizard.afterSubmit.body')"
    />

    <div class="flex flex-wrap items-center gap-2.5">
        <AdminButton @click="submit">{{
            t('garageWizard.submit')
        }}</AdminButton>
        <AdminButton variant="secondary" :href="plan(query)">
            {{ t('garageWizard.toPlanBack') }}
        </AdminButton>
    </div>
</template>
