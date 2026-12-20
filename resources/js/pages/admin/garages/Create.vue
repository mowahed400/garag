<script setup lang="ts">
import { Head, setLayoutProps } from '@inertiajs/vue3';
import { computed, watchEffect } from 'vue';
import DetailsStep from '@/components/admin/garage-wizard/DetailsStep.vue';
import PlanStep from '@/components/admin/garage-wizard/PlanStep.vue';
import ReviewStep from '@/components/admin/garage-wizard/ReviewStep.vue';
import PageHeader from '@/components/admin/PageHeader.vue';
import Stepper from '@/components/admin/Stepper.vue';
import { useI18n } from '@/i18n';
import { garageWizardSeeds } from '@/mocks/garages';
import type { GarageSlug } from '@/mocks/garages';

/**
 * إضافة كراج (23:1522) → اختيار الاشتراك (25:2176) → مراجعة البيانات
 * (25:2361). With ?garage=<slug> the same steps become تعديل الكراج,
 * prefilled from that garage's mock data.
 */
const props = defineProps<{
    step: 'details' | 'plan' | 'review';
    garage: GarageSlug | null;
}>();

const { t, tl } = useI18n();

const STEPS = ['details', 'plan', 'review'] as const;

const title = computed(() =>
    props.garage ? t('garage.edit') : t('garageWizard.title'),
);

watchEffect(() =>
    setLayoutProps({
        breadcrumbs: [props.garage ? 'garage.edit' : 'garageWizard.crumb'],
    }),
);
</script>

<template>
    <Head :title="title" />

    <PageHeader
        :title="title"
        :subtitle="
            garage
                ? t('garageWizard.editSubtitle', {
                      name: tl(garageWizardSeeds[garage].name),
                  })
                : t('garageWizard.subtitle')
        "
    />

    <Stepper
        :steps="STEPS.map((key) => t(`garageWizard.step.${key}`))"
        :current="STEPS.indexOf(step)"
    />

    <DetailsStep v-if="step === 'details'" :garage="garage" />
    <PlanStep v-else-if="step === 'plan'" :garage="garage" />
    <ReviewStep v-else :garage="garage" />
</template>
