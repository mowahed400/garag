<script setup lang="ts">
import { Head, setLayoutProps } from '@inertiajs/vue3';
import { computed, reactive, ref, watch } from 'vue';
import { toast } from 'vue-sonner';
import AdminButton from '@/components/admin/AdminButton.vue';
import DetailCard from '@/components/admin/DetailCard.vue';
import FormField from '@/components/admin/FormField.vue';
import FormInput from '@/components/admin/FormInput.vue';
import FormSelect from '@/components/admin/FormSelect.vue';
import PageHeader from '@/components/admin/PageHeader.vue';
import SectionCard from '@/components/admin/SectionCard.vue';
import { useI18n } from '@/i18n';
import type { TranslationKey } from '@/i18n';
import { planDetails, planLabel } from '@/mocks/companies';
import type { PlanKey } from '@/mocks/companies';
import { normalizePlanNumber, planNumber, planEstimate } from '@/lib/planForm';

const props = defineProps<{ plan: PlanKey | 'create' }>();
const { t, money, n, locale } = useI18n();
setLayoutProps({ breadcrumbs: ['nav.subscriptions', 'workflow.plan.title'] });
const form = reactive({
    name: '',
    capacity: '',
    garages: '',
    monthly: '',
    annual: '',
    commission: '',
    status: 'draft',
});
const submitted = ref(false);
function initialize() {
    const seed = props.plan === 'create' ? null : planDetails[props.plan];
    Object.assign(form, {
        name: props.plan === 'create' ? '' : t(planLabel[props.plan]),
        capacity: seed ? String(seed.cap) : '',
        garages: props.plan === 'pro' ? '3' : '',
        monthly: seed ? String(seed.monthlyFee) : '',
        annual: seed ? String(seed.monthlyFee * 10) : '',
        commission: seed ? String(seed.commissionRate) : '',
        status: 'draft',
    });
    try {
        const saved: unknown = JSON.parse(
            sessionStorage.getItem(`plan-demo:${props.plan}`) ?? 'null',
        );
        if (saved && typeof saved === 'object') {
            for (const field of Object.keys(form) as (keyof typeof form)[]) {
                const value = (saved as Record<string, unknown>)[field];
                if (
                    typeof value === 'string' &&
                    (field !== 'status' ||
                        ['draft', 'published'].includes(value))
                )
                    form[field] = value;
            }
        }
    } catch {
        /* Saved demo drafts are optional. */
    }
    submitted.value = false;
}
watch(() => props.plan, initialize, { immediate: true });
const pricing = ['monthly', 'annual', 'commission'] as const;
const identity = ['name', 'capacity', 'garages'] as const;
type Field = (typeof pricing)[number] | (typeof identity)[number];
const labels: Record<Field, TranslationKey> = {
    name: 'workflow.plan.name',
    capacity: 'workflow.plan.capacity',
    garages: 'workflow.plan.garages',
    monthly: 'workflow.plan.monthly',
    annual: 'workflow.plan.annual',
    commission: 'workflow.plan.commission',
};
const errors = computed(() =>
    Object.fromEntries(
        [...identity, ...pricing].map((field) => [
            field,
            field === 'name'
                ? !form.name.trim()
                    ? t('workflow.form.required')
                    : ''
                : field === 'garages' && !form.garages.trim()
                  ? ''
                  : planNumber(form[field], field === 'commission') === null
                    ? t(
                          field === 'commission'
                              ? 'workflow.form.rate'
                              : ['monthly', 'annual'].includes(field)
                                ? 'workflow.form.money'
                                : 'workflow.form.positive',
                      )
                    : '',
        ]),
    ),
);
function display(field: Field) {
    if (field === 'name' || locale.value === 'en') return form[field];
    return form[field]
        .replace(/\d/g, (digit) => n(Number(digit)))
        .replace(/,/g, '٬')
        .replace(/\./g, '٫');
}
function update(field: Field, value: string | number | undefined) {
    form[field] =
        field === 'name'
            ? String(value ?? '')
            : normalizePlanNumber(String(value ?? ''));
}
const estimate = computed(() => planEstimate(form.commission));
const estimateRows = computed(() => [
    { label: t('workflow.plan.payment'), value: money(10000) },
    {
        label: t('workflow.plan.platform'),
        value: estimate.value ? money(estimate.value.commission) : '—',
    },
    {
        label: t('workflow.plan.net'),
        value: estimate.value ? money(estimate.value.net) : '—',
    },
]);
function save(publish: boolean) {
    submitted.value = true;
    const invalid = [...pricing, ...identity].find(
        (field) => errors.value[field],
    );
    if (invalid) {
        toast.error(t('workflow.form.fix'));
        document.getElementById(`plan-${invalid}`)?.focus();
        return;
    }
    form.status = publish ? 'published' : 'draft';
    try {
        sessionStorage.setItem(`plan-demo:${props.plan}`, JSON.stringify(form));
    } catch {
        /* The current form remains usable without storage. */
    }
    toast.success(
        t(publish ? 'workflow.plan.publishSaved' : 'workflow.plan.saved'),
    );
}
</script>

<template>
    <Head :title="t('workflow.plan.title')" />
    <PageHeader
        :title="t('workflow.plan.title')"
        :subtitle="t('workflow.plan.subtitle')"
    />
    <form class="flex flex-col gap-4" novalidate @submit.prevent="save(true)">
        <div class="grid items-start gap-3 lg:grid-cols-2">
            <SectionCard :title="t('workflow.plan.pricing')">
                <FormField
                    v-for="field in pricing"
                    :key="field"
                    :label="t(labels[field])"
                    :for="`plan-${field}`"
                    :error="submitted ? errors[field] : undefined"
                >
                    <div class="flex items-center gap-2">
                        <FormInput
                            class="min-w-0"
                            :id="`plan-${field}`"
                            :model-value="display(field)"
                            :inputmode="
                                field === 'commission' ? 'decimal' : 'numeric'
                            "
                            required
                            :aria-invalid="submitted && !!errors[field]"
                            @update:model-value="update(field, $event)"
                        />
                        <span class="shrink-0 text-label text-ink-muted">{{
                            t(
                                field === 'commission'
                                    ? 'workflow.plan.percent'
                                    : 'currency.iqd',
                            )
                        }}</span>
                    </div>
                </FormField>
                <FormField :label="t('workflow.plan.scope')" for="plan-scope"
                    ><FormInput
                        id="plan-scope"
                        :model-value="t('workflow.plan.scopeValue')"
                        readonly
                /></FormField>
            </SectionCard>
            <SectionCard :title="t('workflow.plan.identity')">
                <FormField
                    v-for="field in identity"
                    :key="field"
                    :label="t(labels[field])"
                    :for="`plan-${field}`"
                    :error="submitted ? errors[field] : undefined"
                >
                    <div class="flex items-center gap-2">
                        <FormInput
                            class="min-w-0"
                            :id="`plan-${field}`"
                            :model-value="display(field)"
                            :inputmode="field === 'name' ? 'text' : 'numeric'"
                            :maxlength="field === 'name' ? 100 : 16"
                            :required="field !== 'garages'"
                            :aria-invalid="submitted && !!errors[field]"
                            @update:model-value="update(field, $event)"
                        />
                        <span
                            v-if="field !== 'name'"
                            class="shrink-0 text-label text-ink-muted"
                            >{{
                                t(
                                    field === 'capacity'
                                        ? 'workflow.plan.spaces'
                                        : 'workflow.plan.garagesUnit',
                                )
                            }}</span
                        >
                    </div>
                </FormField>
                <FormField :label="t('workflow.plan.status')" for="plan-status"
                    ><FormSelect
                        id="plan-status"
                        v-model="form.status"
                        :options="[
                            { value: 'draft', label: t('workflow.form.draft') },
                            {
                                value: 'published',
                                label: t('workflow.plan.published'),
                            },
                        ]"
                /></FormField>
            </SectionCard>
        </div>
        <DetailCard
            :title="t('workflow.plan.preview')"
            :rows="estimateRows"
            plain
        />
        <div class="flex flex-wrap gap-2">
            <AdminButton type="submit">{{
                t('workflow.plan.publish')
            }}</AdminButton>
            <AdminButton variant="secondary" @click="save(false)">{{
                t('workflow.form.save')
            }}</AdminButton>
            <AdminButton href="/subscriptions" variant="secondary">{{
                t('workflow.form.back')
            }}</AdminButton>
        </div>
    </form>
</template>
