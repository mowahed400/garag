<script setup lang="ts">
import { computed } from 'vue';
import AdminButton from '@/components/admin/AdminButton.vue';
import FormField from '@/components/admin/FormField.vue';
import FormInput from '@/components/admin/FormInput.vue';
import FormSelect from '@/components/admin/FormSelect.vue';
import SectionCard from '@/components/admin/SectionCard.vue';
import { useGarageWizard } from '@/composables/useGarageWizard';
import { useI18n } from '@/i18n';
import { planDetails, planLabel } from '@/mocks/companies';
import type { PlanKey } from '@/mocks/companies';
import type { GarageSlug } from '@/mocks/garages';
import { create } from '@/routes/garages';
import { review } from '@/routes/garages/create';

/** Step 2 · Subscription (Figma 25:2176). */
const props = defineProps<{ garage: GarageSlug | null }>();

const { t, money, locale } = useI18n();
const { draft, query } = useGarageWizard(props.garage, locale.value);

const PLANS: PlanKey[] = ['basic', 'pro', 'enterprise'];

const rate = (key: PlanKey) =>
    t('unit.percent', { value: planDetails[key].commissionRate });

const planOptions = computed(() =>
    PLANS.map((key) => ({
        value: key,
        label: t('garageWizard.plan.option', {
            plan: t(planLabel[key]),
            cap: planDetails[key].cap,
        }),
    })),
);
const cycleOptions = computed(() =>
    (['monthly', 'yearly'] as const).map((key) => ({
        value: key,
        label: t(`garageWizard.cycle.${key}`),
    })),
);

const selected = computed(() => planDetails[draft.plan]);
</script>

<template>
    <!-- Plan comparison: Basic · Pro · Enterprise -->
    <div
        role="radiogroup"
        :aria-label="t('garageWizard.field.plan')"
        class="grid gap-3 md:grid-cols-3"
    >
        <button
            v-for="key in PLANS"
            :key="key"
            type="button"
            role="radio"
            :aria-checked="draft.plan === key"
            :class="[
                'flex flex-col gap-2 rounded-card p-4 text-start transition-colors focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:outline-none',
                draft.plan === key
                    ? 'border border-transparent bg-brand-soft'
                    : 'border border-line bg-white hover:bg-canvas',
            ]"
            @click="draft.plan = key"
        >
            <span class="text-title font-extrabold text-ink">
                {{ t(planLabel[key]) }}
            </span>
            <span class="text-title font-extrabold text-ink">
                {{
                    t('garageWizard.plan.perMonth', {
                        amount: money(planDetails[key].monthlyFee),
                    })
                }}
            </span>
            <span class="text-control font-medium text-ink">
                {{
                    t('garageWizard.plan.terms', {
                        cap: planDetails[key].cap,
                        rate: rate(key),
                    })
                }}
            </span>
            <span class="text-body font-medium text-ink-muted">
                {{
                    t(
                        draft.plan === key
                            ? 'garageWizard.plan.selected'
                            : 'garageWizard.plan.choose',
                    )
                }}
            </span>
        </button>
    </div>

    <!-- Subscription and billing -->
    <SectionCard :title="t('garageWizard.billing')">
        <div class="grid gap-x-3 gap-y-[9px] md:grid-cols-2">
            <FormField :label="t('garageWizard.field.plan')" for="garage-plan">
                <FormSelect
                    id="garage-plan"
                    v-model="draft.plan"
                    :options="planOptions"
                />
            </FormField>
            <FormField
                :label="t('garageWizard.field.cycle')"
                for="garage-cycle"
            >
                <FormSelect
                    id="garage-cycle"
                    v-model="draft.billing"
                    :options="cycleOptions"
                />
            </FormField>
            <FormField
                :label="t('garageWizard.field.monthlyPrice')"
                for="garage-price"
            >
                <FormInput
                    id="garage-price"
                    :model-value="money(selected.monthlyFee)"
                    readonly
                />
            </FormField>
            <FormField
                :label="t('garageWizard.field.commission')"
                for="garage-commission"
            >
                <FormInput
                    id="garage-commission"
                    :model-value="rate(draft.plan)"
                    readonly
                />
            </FormField>
        </div>
    </SectionCard>

    <div class="flex flex-wrap items-center gap-2.5">
        <AdminButton :href="review(query)">
            {{ t('garageWizard.toReview') }}
        </AdminButton>
        <AdminButton variant="secondary" :href="create(query)">
            {{ t('garageWizard.toDetails') }}
        </AdminButton>
    </div>
</template>
