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
import { isIraqiMobile, normalizeDigits } from '@/composables/useDemoForm';
import { useI18n } from '@/i18n';
import type { TranslationKey } from '@/i18n';
import { garageNames, governorates } from '@/mocks/common';
import { memberProfiles, teamMembers } from '@/mocks/team';
import { index, show } from '@/routes/team';

/**
 * Add member, and with ?member=<id> Edit assignment (prefilled). Not designed
 * in Figma: built from the add-fuel-station form's patterns. Front-end only:
 * saving shows a toast.
 */
const props = defineProps<{ memberId: string | null }>();

const { t, tl, locale } = useI18n();

const editing = computed(() =>
    teamMembers.find((row) => row.id === props.memberId),
);

watchEffect(() =>
    setLayoutProps({
        breadcrumbs: [
            'nav.team',
            editing.value ? 'team.profile.editAssignment' : 'team.form.title',
        ],
    }),
);

const ROLES = ['staff', 'manager', 'supervisor'] as const;
type Role = (typeof ROLES)[number];
const roleLabel: Record<Role, TranslationKey> = {
    staff: 'role.garageStaff',
    manager: 'role.garageManager',
    supervisor: 'role.supervisor',
};

const GOVERNORATES = ['baghdad', 'basra', 'nineveh', 'erbil'] as const;
type Governorate = (typeof GOVERNORATES)[number];
type GarageKey = keyof typeof garageNames;

const STATUSES = ['active', 'pending', 'suspended'] as const;
type AccountStatus = (typeof STATUSES)[number];
const statusLabel: Record<AccountStatus, TranslationKey> = {
    active: 'status.active',
    pending: 'team.status.awaitingActivation',
    suspended: 'users.status.suspended',
};

// Prefill: map the list's localized values back to option keys.
const source = editing.value;
const keyOf = <K extends string>(
    table: Record<K, { ar: string }>,
    value: { ar: string } | undefined,
): K | '' =>
    ((Object.keys(table) as K[]).find((k) => table[k].ar === value?.ar) ??
        '') as K | '';

const form = reactive({
    name: source ? tl(source.name) : '',
    phone: '',
    governorate: keyOf(
        governorates as Record<Governorate, { ar: string }>,
        source?.governorate,
    ),
    status: (source?.status === 'awaitingActivation'
        ? 'pending'
        : source
          ? 'active'
          : 'pending') as AccountStatus,
    role: (source
        ? source.kind === 'supervisor'
            ? 'supervisor'
            : source.role === 'role.garageManagerF'
              ? 'manager'
              : 'staff'
        : '') as Role | '',
    garage:
        source?.kind === 'staff'
            ? keyOf(
                  garageNames as Record<GarageKey, { ar: string }>,
                  source.place,
              )
            : ('' as GarageKey | ''),
    route: source?.kind === 'supervisor' ? tl(source.place) : '',
    scope: source
        ? memberProfiles[source.id]
            ? tl(memberProfiles[source.id].scope)
            : ''
        : '',
    shiftStart: source?.shift[0] ?? '08:00',
    shiftEnd: source?.shift[1] ?? '16:00',
});

const isSupervisor = computed(() => form.role === 'supervisor');

const governorateOptions = computed(() =>
    GOVERNORATES.map((key) => ({ value: key, label: tl(governorates[key]) })),
);
const garageOptions = computed(() =>
    (Object.keys(garageNames) as GarageKey[]).map((key) => ({
        value: key,
        label: tl(garageNames[key]),
    })),
);
const statusOptions = computed(() =>
    STATUSES.map((key) => ({ value: key, label: t(statusLabel[key]) })),
);

// Times and phone are stored with Western digits and shown with the locale's.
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
type Field =
    | 'name'
    | 'phone'
    | 'governorate'
    | 'role'
    | 'garage'
    | 'route'
    | 'shift';
const errors = reactive<Partial<Record<Field, TranslationKey>>>({});
const attempted = ref(false);

function validate(): boolean {
    const required = 'form.error.required' as const;
    errors.name = form.name.trim() ? undefined : required;
    errors.phone =
        !form.phone || isIraqiMobile(form.phone)
            ? undefined
            : 'team.error.phone';
    errors.governorate = form.governorate ? undefined : required;
    errors.role = form.role ? undefined : 'team.error.role';
    errors.garage =
        form.role && !isSupervisor.value && !form.garage ? required : undefined;
    errors.route =
        isSupervisor.value && !form.route.trim() ? required : undefined;
    errors.shift =
        !TIME.test(form.shiftStart) || !TIME.test(form.shiftEnd)
            ? 'fuel.error.time'
            : form.shiftEnd > form.shiftStart
              ? undefined
              : 'team.error.order';

    return Object.values(errors).every((e) => !e);
}

watch(form, () => attempted.value && validate(), { deep: true });

async function save() {
    attempted.value = true;

    if (validate()) {
        toast.success(t('team.form.saved'));

        return;
    }

    toast.error(t('fuel.error.summary'));
    await nextTick();
    document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
}

const err = (key: TranslationKey | undefined) => (key ? t(key) : undefined);
const title = computed(() =>
    editing.value ? t('team.profile.editAssignment') : t('team.form.title'),
);
</script>

<template>
    <Head :title="title" />

    <PageHeader
        :title="title"
        :subtitle="
            editing
                ? t('team.form.editSubtitle', { name: tl(editing.name) })
                : t('team.form.subtitle')
        "
    />

    <!-- Member details · role and assignment -->
    <div class="grid items-start gap-3 lg:grid-cols-2">
        <SectionCard :title="t('team.form.member')">
            <div class="flex flex-col gap-[9px]">
                <FormField
                    :label="t('team.form.name')"
                    for="member-name"
                    :error="err(errors.name)"
                >
                    <FormInput
                        id="member-name"
                        v-model="form.name"
                        dir="auto"
                        autocomplete="off"
                        :aria-invalid="!!errors.name"
                    />
                </FormField>
                <div class="grid gap-x-2.5 gap-y-[9px] sm:grid-cols-2">
                    <FormField :label="t('team.col.id')" for="member-id">
                        <FormInput
                            id="member-id"
                            :model-value="
                                editing ? editing.id : t('team.form.idAuto')
                            "
                            dir="auto"
                            readonly
                            :class="!editing && 'text-ink-muted'"
                        />
                    </FormField>
                    <FormField
                        :label="t('team.form.phone')"
                        for="member-phone"
                        :error="err(errors.phone)"
                    >
                        <FormInput
                            id="member-phone"
                            :model-value="localDigits(form.phone)"
                            :placeholder="localDigits('07701234567')"
                            dir="ltr"
                            class="text-end"
                            inputmode="tel"
                            autocomplete="off"
                            :aria-invalid="!!errors.phone"
                            @update:model-value="
                                (value) =>
                                    (form.phone = normalizeDigits(String(value))
                                        .replace(/\D/g, '')
                                        .slice(0, 11))
                            "
                        />
                    </FormField>
                </div>
                <div class="grid gap-x-2.5 gap-y-[9px] sm:grid-cols-2">
                    <FormField
                        :label="t('team.form.governorate')"
                        for="member-governorate"
                        :error="err(errors.governorate)"
                    >
                        <FormSelect
                            id="member-governorate"
                            v-model="form.governorate"
                            :options="governorateOptions"
                            :placeholder="t('fuel.form.select')"
                            :aria-invalid="!!errors.governorate"
                        />
                    </FormField>
                    <FormField
                        :label="t('team.profile.accountStatus')"
                        for="member-status"
                    >
                        <FormSelect
                            id="member-status"
                            v-model="form.status"
                            :options="statusOptions"
                        />
                    </FormField>
                </div>
            </div>
        </SectionCard>

        <SectionCard
            :title="t('team.form.assignment')"
            :subtitle="t('team.form.assignmentHint')"
            large-subtitle
        >
            <div class="flex flex-col gap-[9px]">
                <fieldset
                    class="flex flex-col gap-[9px]"
                    :aria-label="t('team.profile.role')"
                    :aria-invalid="!!errors.role"
                    tabindex="-1"
                >
                    <ChoiceOption
                        v-for="role in ROLES"
                        :key="role"
                        v-model="form.role"
                        name="member-role"
                        :value="role"
                        :label="t(roleLabel[role])"
                        compact
                    />
                </fieldset>
                <p
                    v-if="errors.role"
                    class="text-small font-medium text-danger"
                >
                    {{ t(errors.role) }}
                </p>

                <FormField
                    v-if="form.role && !isSupervisor"
                    :label="t('team.col.garage')"
                    for="member-garage"
                    :error="err(errors.garage)"
                >
                    <FormSelect
                        id="member-garage"
                        v-model="form.garage"
                        :options="garageOptions"
                        :placeholder="t('fuel.form.select')"
                        :aria-invalid="!!errors.garage"
                    />
                </FormField>

                <template v-if="isSupervisor">
                    <FormField
                        :label="t('team.col.route')"
                        for="member-route"
                        :error="err(errors.route)"
                    >
                        <FormInput
                            id="member-route"
                            v-model="form.route"
                            dir="auto"
                            autocomplete="off"
                            :aria-invalid="!!errors.route"
                        />
                    </FormField>
                    <FormField
                        :label="t('team.profile.scope')"
                        for="member-scope"
                    >
                        <FormInput
                            id="member-scope"
                            v-model="form.scope"
                            dir="auto"
                            autocomplete="off"
                            :placeholder="t('team.form.scopePlaceholder')"
                        />
                    </FormField>
                </template>

                <div class="grid gap-x-2.5 gap-y-[9px] sm:grid-cols-2">
                    <FormField
                        v-for="edge in ['shiftStart', 'shiftEnd'] as const"
                        :key="edge"
                        :label="t(`team.form.${edge}`)"
                        :for="`member-${edge}`"
                    >
                        <FormInput
                            :id="`member-${edge}`"
                            :model-value="localDigits(form[edge])"
                            inputmode="numeric"
                            autocomplete="off"
                            :aria-invalid="!!errors.shift"
                            @update:model-value="
                                (value) => (form[edge] = toTime(String(value)))
                            "
                        />
                    </FormField>
                </div>
                <p
                    v-if="errors.shift"
                    class="text-small font-medium text-danger"
                >
                    {{ t(errors.shift) }}
                </p>
            </div>
        </SectionCard>
    </div>

    <div class="flex flex-wrap items-center gap-2.5">
        <AdminButton @click="save">
            {{ editing ? t('team.form.saveChanges') : t('team.form.save') }}
        </AdminButton>
        <AdminButton
            variant="secondary"
            :href="editing ? show(editing.id) : index()"
        >
            {{ t('fuel.form.cancel') }}
        </AdminButton>
    </div>
</template>
