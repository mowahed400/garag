<script setup lang="ts">
import { router } from '@inertiajs/vue3';
import { computed, nextTick, reactive, ref, watch } from 'vue';
import { toast } from 'vue-sonner';
import AdminButton from '@/components/admin/AdminButton.vue';
import ChoiceOption from '@/components/admin/ChoiceOption.vue';
import FormField from '@/components/admin/FormField.vue';
import FormInput from '@/components/admin/FormInput.vue';
import FormSelect from '@/components/admin/FormSelect.vue';
import SectionCard from '@/components/admin/SectionCard.vue';
import {
    digitsOnly,
    useGarageWizard,
    validateDetails,
} from '@/composables/useGarageWizard';
import type { DraftErrors, GarageDraft } from '@/composables/useGarageWizard';
import { useI18n } from '@/i18n';
import { governorates } from '@/mocks/common';
import { owners } from '@/mocks/companies';
import { EQUIPMENT_KEYS, garageManagers, garageStatus } from '@/mocks/garages';
import type { ContractMode, GarageSlug, SiteType } from '@/mocks/garages';
import { plan } from '@/routes/garages/create';

/** Step 1 · Details & operations (Figma 23:1522). */
const props = defineProps<{ garage: GarageSlug | null }>();

const { t, tl, locale } = useI18n();
const { draft, query } = useGarageWizard(props.garage, locale.value);

const options = <K extends string>(
    entries: Record<K, { ar: string; en: string }>,
    keys = Object.keys(entries) as K[],
) =>
    computed(() =>
        keys.map((key) => ({ value: key, label: tl(entries[key]) })),
    );

const ownerOptions = options(owners);
const governorateOptions = options(governorates, [
    'baghdad',
    'basra',
    'nineveh',
    'erbil',
]);
const managerOptions = options(garageManagers);
const statusOptions = computed(() =>
    (Object.keys(garageStatus) as (keyof typeof garageStatus)[]).map((key) => ({
        value: key,
        label: t(garageStatus[key].label),
    })),
);

const CONTRACTS: ContractMode[] = ['upload', 'template', 'none'];
const SITE_TYPES: SiteType[] = ['private', 'municipal'];

/** Numbers are stored with Western digits and shown with the locale's. */
const localDigits = (value: string) =>
    locale.value === 'ar'
        ? value.replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)])
        : value;
const numberModel = (key: 'spots' | 'floors') =>
    computed({
        get: () => localDigits(draft[key]),
        set: (value: string | number | undefined) =>
            (draft[key] = digitsOnly(String(value ?? ''))),
    });
const spots = numberModel('spots');
const floors = numberModel('floors');

// Contract PDF: only the file name is kept (nothing is uploaded).
const fileInput = ref<HTMLInputElement>();
function onFile(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    draft.contractFile = file ? file.name : null;
}

// Errors appear after the first "continue" and clear as fields are fixed.
const errors = reactive<DraftErrors>({});
const attempted = ref(false);

function refreshErrors() {
    const next = validateDetails(draft);

    for (const key of Object.keys(errors) as (keyof GarageDraft)[]) {
        delete errors[key];
    }

    Object.assign(errors, next);
}

watch(draft, () => attempted.value && refreshErrors(), { deep: true });

const err = (key: keyof GarageDraft) =>
    errors[key] ? t(errors[key]) : undefined;

async function next() {
    attempted.value = true;
    refreshErrors();

    if (Object.keys(errors).length === 0) {
        router.visit(plan(query));

        return;
    }

    toast.error(t('garageWizard.error.summary'));
    await nextTick();
    document
        .querySelector<HTMLElement>('[aria-invalid="true"]')
        ?.focus({ preventScroll: false });
}

const saveDraft = () => toast.success(t('garageWizard.toast.draft'));
</script>

<template>
    <!-- Garage details -->
    <SectionCard :title="t('garageWizard.details')">
        <div class="grid gap-x-3 gap-y-[9px] md:grid-cols-2">
            <FormField
                :label="t('garageWizard.field.name')"
                for="garage-name"
                :error="err('name')"
            >
                <FormInput
                    id="garage-name"
                    v-model="draft.name"
                    autocomplete="off"
                    dir="auto"
                    :aria-invalid="!!errors.name"
                />
            </FormField>
            <FormField
                :label="t('garageWizard.field.owner')"
                for="garage-owner"
                :error="err('owner')"
            >
                <FormSelect
                    id="garage-owner"
                    v-model="draft.owner"
                    :options="ownerOptions"
                    :placeholder="t('garageWizard.select')"
                    :aria-invalid="!!errors.owner"
                />
            </FormField>
            <FormField
                :label="t('garageWizard.field.governorate')"
                for="garage-governorate"
                :error="err('governorate')"
            >
                <FormSelect
                    id="garage-governorate"
                    v-model="draft.governorate"
                    :options="governorateOptions"
                    :placeholder="t('garageWizard.select')"
                    :aria-invalid="!!errors.governorate"
                />
            </FormField>
            <FormField
                :label="t('garageWizard.field.address')"
                for="garage-address"
                :error="err('address')"
            >
                <FormInput
                    id="garage-address"
                    v-model="draft.address"
                    autocomplete="off"
                    dir="auto"
                    :aria-invalid="!!errors.address"
                />
            </FormField>
            <FormField
                :label="t('garageWizard.field.spots')"
                for="garage-spots"
                :error="err('spots')"
            >
                <FormInput
                    id="garage-spots"
                    v-model="spots"
                    inputmode="numeric"
                    autocomplete="off"
                    :aria-invalid="!!errors.spots"
                />
            </FormField>
            <FormField
                :label="t('garageWizard.field.floors')"
                for="garage-floors"
                :error="err('floors')"
            >
                <FormInput
                    id="garage-floors"
                    v-model="floors"
                    inputmode="numeric"
                    autocomplete="off"
                    :aria-invalid="!!errors.floors"
                />
            </FormField>
            <FormField
                :label="t('garageWizard.field.manager')"
                for="garage-manager"
            >
                <FormSelect
                    id="garage-manager"
                    v-model="draft.manager"
                    :options="managerOptions"
                    :placeholder="t('garageWizard.select')"
                />
            </FormField>
            <FormField
                :label="t('garageWizard.field.status')"
                for="garage-status"
            >
                <FormSelect
                    id="garage-status"
                    v-model="draft.status"
                    :options="statusOptions"
                />
            </FormField>
        </div>
    </SectionCard>

    <!-- Site classification and equipment: site type · equipment · garage contract -->
    <div class="grid items-start gap-3 md:grid-cols-2 xl:grid-cols-3">
        <SectionCard
            :title="t('garageWizard.siteType')"
            :subtitle="t('garageWizard.siteType.hint')"
        >
            <fieldset
                class="flex flex-col gap-2"
                :aria-invalid="!!errors.siteType"
                :aria-label="t('garageWizard.siteType')"
                tabindex="-1"
            >
                <ChoiceOption
                    v-for="type in SITE_TYPES"
                    :key="type"
                    v-model="draft.siteType"
                    name="site-type"
                    :value="type"
                    :label="t(`garageWizard.siteType.${type}`)"
                />
            </fieldset>
            <p
                v-if="errors.siteType"
                class="text-small font-medium text-danger"
            >
                {{ t(errors.siteType) }}
            </p>
        </SectionCard>

        <SectionCard
            :title="t('garageWizard.equipment')"
            :subtitle="t('garageWizard.equipment.hint')"
        >
            <div class="grid items-start gap-2 sm:grid-cols-2">
                <ChoiceOption
                    v-for="key in EQUIPMENT_KEYS"
                    :key="key"
                    v-model="draft.equipment[key]"
                    type="checkbox"
                    :label="t(`garageWizard.equipment.${key}`)"
                />
            </div>
        </SectionCard>

        <SectionCard
            :title="t('garageWizard.contract')"
            :subtitle="t('garageWizard.contract.hint')"
            class="md:col-span-2 xl:col-span-1"
            tight
        >
            <fieldset
                class="flex flex-col gap-1.5"
                :aria-label="t('garageWizard.contract')"
            >
                <ChoiceOption
                    v-for="mode in CONTRACTS"
                    :key="mode"
                    v-model="draft.contract"
                    name="contract"
                    :value="mode"
                    :label="t(`garageWizard.contract.${mode}`)"
                    compact
                />
            </fieldset>
            <div
                v-if="draft.contract === 'upload'"
                class="flex items-center gap-2"
            >
                <span
                    class="min-w-0 flex-1 truncate text-label font-medium text-ink-muted"
                    dir="auto"
                >
                    {{
                        draft.contractFile ?? t('garageWizard.contract.noFile')
                    }}
                </span>
                <input
                    ref="fileInput"
                    type="file"
                    accept="application/pdf"
                    class="sr-only"
                    tabindex="-1"
                    @change="onFile"
                />
                <button
                    type="button"
                    class="shrink-0 rounded-chip border border-line bg-white px-2.5 py-1.5 text-label font-bold text-ink transition-colors hover:bg-canvas"
                    @click="fileInput?.click()"
                >
                    {{ t('garageWizard.contract.choose') }}
                </button>
            </div>
        </SectionCard>
    </div>

    <p class="text-label font-medium text-ink-muted">
        {{ t('garageWizard.detailsHint') }}
    </p>

    <div class="flex flex-wrap items-center gap-3">
        <AdminButton @click="next">{{ t('garageWizard.toPlan') }}</AdminButton>
        <AdminButton variant="secondary" @click="saveDraft">
            {{ t('garageWizard.saveDraft') }}
        </AdminButton>
    </div>
</template>
