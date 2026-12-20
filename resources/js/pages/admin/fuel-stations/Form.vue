<script setup lang="ts">
import { Head, setLayoutProps } from '@inertiajs/vue3';
import { computed, nextTick, reactive, ref, watch, watchEffect } from 'vue';
import { toast } from 'vue-sonner';
import AdminButton from '@/components/admin/AdminButton.vue';
import ChoiceOption from '@/components/admin/ChoiceOption.vue';
import FormField from '@/components/admin/FormField.vue';
import FormInput from '@/components/admin/FormInput.vue';
import FormSelect from '@/components/admin/FormSelect.vue';
import PageHeader from '@/components/admin/PageHeader.vue';
import SectionCard from '@/components/admin/SectionCard.vue';
import { normalizeDigits } from '@/composables/useDemoForm';
import { useI18n } from '@/i18n';
import type { TranslationKey } from '@/i18n';
import {
    FUEL_KEYS,
    fuelLabel,
    fuelStations,
    stationGovernorates,
} from '@/mocks/fuelStations';
import type {
    DayHours,
    FuelKey,
    GovernorateKey,
    StationSlug,
} from '@/mocks/fuelStations';
import { DAYS } from '@/mocks/garages';
import { index, show } from '@/routes/fuel-stations';

/**
 * إضافة محطة وقود (Figma 31:2380). With ?station=<slug> it is تعديل بيانات
 * المحطة, prefilled. Front-end only: saving shows a toast.
 */
const props = defineProps<{ station: StationSlug | null }>();

const { t, tl, locale } = useI18n();

const editing = computed(() =>
    fuelStations.find((row) => row.slug === props.station),
);

watchEffect(() =>
    setLayoutProps({
        breadcrumbs: [
            'nav.fuelStations',
            editing.value ? 'fuel.edit' : 'fuel.form.title',
        ],
    }),
);

type Mode = DayHours['mode'];
type DayRow = { mode: Mode; open: string; close: string };

// New stations start with the design's schedule (06:00–23:00, Fri 12:00–22:00).
const defaultWeek = (): DayRow[] =>
    DAYS.map((_, day) =>
        day === 6
            ? { mode: 'open', open: '12:00', close: '22:00' }
            : { mode: 'open', open: '06:00', close: '23:00' },
    );

const source = editing.value;
const form = reactive({
    name: source ? tl(source.name) : '',
    governorate: (source?.governorate ?? '') as GovernorateKey | '',
    area: source ? tl(source.area) : '',
    address: source ? tl(source.address) : '',
    fuels: Object.fromEntries(
        FUEL_KEYS.map((key) => [key, source?.fuels.includes(key) ?? false]),
    ) as Record<FuelKey, boolean>,
    hours: source
        ? source.hours.map((day): DayRow =>
              day.mode === 'open'
                  ? { mode: 'open', open: day.open, close: day.close }
                  : { mode: day.mode, open: '', close: '' },
          )
        : defaultWeek(),
});

const governorateOptions = computed(() =>
    (Object.keys(stationGovernorates) as GovernorateKey[]).map((key) => ({
        value: key,
        label: tl(stationGovernorates[key]),
    })),
);
const modeOptions = computed(() =>
    (
        [
            ['open', 'fuel.day.working'],
            ['allDay', 'fuel.day.allDay'],
            ['closed', 'fuel.day.closed'],
        ] as const
    ).map(([value, label]) => ({ value, label: t(label) })),
);

// Times are stored as "06:30" (Western digits) and shown with the locale's.
const localDigits = (value: string) =>
    locale.value === 'ar'
        ? value.replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)])
        : value;
function toTime(raw: string): string {
    const digits = normalizeDigits(raw).replace(/\D/g, '').slice(0, 4);

    return digits.length <= 2
        ? digits
        : `${digits.slice(0, 2)}:${digits.slice(2)}`;
}
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

// Validation: after the first save attempt, errors follow the form.
type Errors = {
    name?: TranslationKey;
    governorate?: TranslationKey;
    area?: TranslationKey;
    address?: TranslationKey;
    fuels?: TranslationKey;
    hours: (TranslationKey | undefined)[];
};
const errors = reactive<Errors>({ hours: [] });
const attempted = ref(false);

function validate(): boolean {
    const required = 'form.error.required' as const;
    errors.name = form.name.trim() ? undefined : required;
    errors.governorate = form.governorate ? undefined : required;
    errors.area = form.area.trim() ? undefined : required;
    errors.address = form.address.trim() ? undefined : required;
    errors.fuels = Object.values(form.fuels).some(Boolean)
        ? undefined
        : 'fuel.error.fuels';
    errors.hours = form.hours.map((day) => {
        if (day.mode !== 'open') {
            return undefined;
        }

        if (!TIME.test(day.open) || !TIME.test(day.close)) {
            return 'fuel.error.time';
        }

        return day.close > day.open ? undefined : 'fuel.error.order';
    });

    const { hours, ...fields } = errors;

    return Object.values(fields).every((e) => !e) && hours.every((e) => !e);
}

watch(form, () => attempted.value && validate(), { deep: true });

async function save() {
    attempted.value = true;

    if (validate()) {
        toast.success(t('fuel.form.saved'));

        return;
    }

    toast.error(t('fuel.error.summary'));
    await nextTick();
    document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
}

const err = (key: TranslationKey | undefined) => (key ? t(key) : undefined);
</script>

<template>
    <Head :title="editing ? t('fuel.edit') : t('fuel.form.title')" />

    <PageHeader
        :title="editing ? t('fuel.edit') : t('fuel.form.title')"
        :subtitle="
            editing
                ? t('fuel.form.editSubtitle', { name: tl(editing.name) })
                : t('fuel.form.subtitle')
        "
    />

    <!-- Station details and fuel -->
    <div class="grid items-start gap-3 lg:grid-cols-2">
        <SectionCard :title="t('fuel.form.station')">
            <div class="flex flex-col gap-[9px]">
                <FormField
                    :label="t('fuel.form.name')"
                    for="station-name"
                    :error="err(errors.name)"
                >
                    <FormInput
                        id="station-name"
                        v-model="form.name"
                        dir="auto"
                        autocomplete="off"
                        :aria-invalid="!!errors.name"
                    />
                </FormField>
                <div class="grid gap-x-2.5 gap-y-[9px] sm:grid-cols-2">
                    <FormField
                        :label="t('fuel.form.area')"
                        for="station-area"
                        :error="err(errors.area)"
                    >
                        <FormInput
                            id="station-area"
                            v-model="form.area"
                            dir="auto"
                            autocomplete="off"
                            :aria-invalid="!!errors.area"
                        />
                    </FormField>
                    <FormField
                        :label="t('fuel.form.governorate')"
                        for="station-governorate"
                        :error="err(errors.governorate)"
                    >
                        <FormSelect
                            id="station-governorate"
                            v-model="form.governorate"
                            :options="governorateOptions"
                            :placeholder="t('fuel.form.select')"
                            :aria-invalid="!!errors.governorate"
                        />
                    </FormField>
                </div>
                <FormField
                    :label="t('fuel.form.address')"
                    for="station-address"
                    :error="err(errors.address)"
                >
                    <FormInput
                        id="station-address"
                        v-model="form.address"
                        dir="auto"
                        autocomplete="off"
                        :aria-invalid="!!errors.address"
                    />
                </FormField>
            </div>
        </SectionCard>

        <SectionCard
            :title="t('fuel.form.fuels')"
            :subtitle="t('fuel.form.fuelsHint')"
            large-subtitle
        >
            <fieldset
                class="flex flex-col gap-[9px]"
                :aria-label="t('fuel.form.fuels')"
                :aria-invalid="!!errors.fuels"
                tabindex="-1"
            >
                <ChoiceOption
                    v-for="fuel in FUEL_KEYS"
                    :key="fuel"
                    v-model="form.fuels[fuel]"
                    type="checkbox"
                    :label="t(fuelLabel[fuel])"
                    compact
                    :highlight="false"
                />
            </fieldset>
            <p v-if="errors.fuels" class="text-small font-medium text-danger">
                {{ t(errors.fuels) }}
            </p>
        </SectionCard>
    </div>

    <!-- Opening hours per day -->
    <SectionCard
        :title="t('fuel.form.hours')"
        :subtitle="t('fuel.form.hoursHint')"
        large-subtitle
        snug
    >
        <!-- Below sm each day stacks: name + operation, then the two times -->
        <div>
            <div role="table" class="flex flex-col gap-1">
                <div
                    role="row"
                    class="hidden min-h-9 grid-cols-4 items-center gap-[11px] rounded-row bg-canvas px-2 py-1.5 text-small font-medium text-ink-muted sm:grid"
                >
                    <span role="columnheader">{{ t('fuel.hours.day') }}</span>
                    <span role="columnheader">
                        {{ t('fuel.form.operation') }}
                    </span>
                    <span role="columnheader">{{ t('fuel.hours.open') }}</span>
                    <span role="columnheader">{{ t('fuel.hours.close') }}</span>
                </div>
                <div
                    v-for="(day, i) in form.hours"
                    :key="DAYS[i]"
                    role="row"
                    :class="[
                        'flex flex-col gap-1 rounded-row px-1 py-1',
                        i % 2 === 1 && 'bg-canvas',
                    ]"
                >
                    <div
                        class="grid grid-cols-2 items-center gap-2 sm:grid-cols-4 sm:gap-[11px]"
                    >
                        <span
                            role="rowheader"
                            class="ps-1 text-control font-medium text-ink"
                        >
                            {{ t(DAYS[i]) }}
                        </span>
                        <FormSelect
                            v-model="day.mode"
                            :options="modeOptions"
                            :aria-label="`${t('fuel.form.operation')} · ${t(DAYS[i])}`"
                            compact
                        />
                        <FormInput
                            v-for="edge in ['open', 'close'] as const"
                            :key="edge"
                            :model-value="localDigits(day[edge])"
                            :disabled="day.mode !== 'open'"
                            :placeholder="
                                day.mode === 'open' ? '' : t('common.dash')
                            "
                            :aria-label="`${t(edge === 'open' ? 'fuel.hours.open' : 'fuel.hours.close')} · ${t(DAYS[i])}`"
                            :aria-invalid="!!errors.hours[i]"
                            inputmode="numeric"
                            autocomplete="off"
                            compact
                            @update:model-value="
                                (value) => (day[edge] = toTime(String(value)))
                            "
                        />
                    </div>
                    <p
                        v-if="errors.hours[i]"
                        class="ps-1 text-small font-medium text-danger"
                    >
                        {{ t(errors.hours[i]!) }}
                    </p>
                </div>
            </div>
        </div>
    </SectionCard>

    <div class="flex flex-wrap items-center gap-2.5">
        <AdminButton @click="save">{{ t('fuel.form.save') }}</AdminButton>
        <AdminButton
            variant="secondary"
            :href="editing ? show(editing.slug) : index()"
        >
            {{ t('fuel.form.cancel') }}
        </AdminButton>
    </div>
</template>
