<script setup lang="ts">
import { Head, Link, router, useForm } from '@inertiajs/vue3';
import { computed, nextTick, ref } from 'vue';
import { toast } from 'vue-sonner';
import AdminButton from '@/components/admin/AdminButton.vue';
import DataTable from '@/components/admin/DataTable.vue';
import FormField from '@/components/admin/FormField.vue';
import FormInput from '@/components/admin/FormInput.vue';
import FormSelect from '@/components/admin/FormSelect.vue';
import InfoBox from '@/components/admin/InfoBox.vue';
import SectionCard from '@/components/admin/SectionCard.vue';
import StatusBadge from '@/components/admin/StatusBadge.vue';
import SwitchField from '@/components/admin/website/SwitchField.vue';
import WebsiteHeader from '@/components/admin/website/WebsiteHeader.vue';
import { useI18n } from '@/i18n';
import { home } from '@/routes';
import { destroy, store, update } from '@/routes/website/languages';
import { edit as editTexts } from '@/routes/website/texts';
import type { WebsiteLocale } from '@/types/website';

/** Website setup · languages and dialects. */
type Row = WebsiteLocale & { ownTexts: number; totalTexts: number };

const props = defineProps<{ locales: Row[] }>();

defineOptions({ layout: { breadcrumbs: ['nav.website'] } });

const { t, n } = useI18n();

const columns = computed(() => [
    { key: 'label', label: t('website.locale'), emphasis: true },
    {
        key: 'code',
        label: t('website.languages.code'),
        class: 'max-w-20',
    },
    { key: 'fallback', label: t('website.languages.fallback') },
    { key: 'texts', label: t('website.languages.texts') },
    { key: 'status', label: t('website.table.status') },
    { key: 'actions', label: t('website.table.actions'), class: 'min-w-80' },
]);

const blank = {
    code: '',
    name: '',
    dialect: '',
    direction: 'rtl',
    digits: 'arab',
    fallback: '',
    isActive: false,
    isDefault: false,
};
const form = useForm({ ...blank });

/** null: form closed · 'new' · or the language being edited. */
const editing = ref<Row | 'new' | null>(null);
const card = ref<HTMLElement | null>(null);

async function open(target: Row | 'new'): Promise<void> {
    editing.value = target;
    form.clearErrors();
    Object.assign(
        form,
        target === 'new'
            ? blank
            : {
                  code: target.code,
                  name: target.name,
                  dialect: target.dialect ?? '',
                  direction: target.direction,
                  digits: target.digits,
                  fallback: target.fallback ?? '',
                  isActive: target.isActive,
                  isDefault: target.isDefault,
              },
    );
    await nextTick();
    card.value?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    card.value?.querySelector('input')?.focus({ preventScroll: true });
}

function save(): void {
    if (!editing.value) {
        return;
    }

    form.submit(editing.value === 'new' ? store() : update(editing.value.id), {
        preserveScroll: true,
        onSuccess: () => (editing.value = null),
    });
}

function remove(row: Row): void {
    if (
        window.confirm(
            t('website.languages.deleteConfirm', { name: row.label }),
        )
    ) {
        router.visit(destroy(row.id), {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => (editing.value = null),
            onError: (errors) => toast.error(Object.values(errors)[0]),
        });
    }
}

const fallbackOptions = computed(() => [
    { value: '', label: t('website.languages.noFallback') },
    ...props.locales
        .filter((row) => row.code !== form.code)
        .map((row) => ({ value: row.code, label: row.label })),
]);

const labelOf = (code: string | null) =>
    props.locales.find((row) => row.code === code)?.label ?? '—';

const action =
    'rounded-chip px-2 py-1 text-label font-bold hover:bg-brand-soft';
</script>

<template>
    <Head :title="`${t('website.tab.languages')} · ${t('nav.website')}`" />

    <WebsiteHeader :subtitle="t('website.languages.subtitle')">
        <template #actions>
            <AdminButton @click="open('new')">
                {{ t('website.languages.add') }}
            </AdminButton>
        </template>
    </WebsiteHeader>

    <SectionCard :title="t('website.tab.languages')" dense>
        <DataTable
            :columns="columns"
            :rows="locales"
            row-key="id"
            min-width="960px"
        >
            <template #cell-code="{ row }">
                <bdi dir="ltr">{{ row.code }}</bdi>
            </template>
            <template #cell-fallback="{ row }">
                {{ labelOf(row.fallback) }}
            </template>
            <template #cell-texts="{ row }">
                {{
                    t('website.languages.textsOf', {
                        own: n(row.ownTexts),
                        total: n(row.totalTexts),
                    })
                }}
            </template>
            <template #cell-status="{ row }">
                <span class="flex flex-wrap gap-1">
                    <StatusBadge
                        :label="
                            row.isActive
                                ? t('website.content.visible')
                                : t('website.content.hidden')
                        "
                        :tone="row.isActive ? 'success' : 'neutral'"
                    />
                    <StatusBadge
                        v-if="row.isDefault"
                        :label="t('website.languages.defaultBadge')"
                        tone="brand"
                    />
                </span>
            </template>
            <template #cell-actions="{ row }">
                <span class="flex items-center">
                    <Link
                        :href="editTexts({ query: { locale: row.code } })"
                        :class="[action, 'text-brand']"
                    >
                        {{ t('website.languages.editTexts') }}
                    </Link>
                    <a
                        :href="home.url({ query: { lang: row.code } })"
                        target="_blank"
                        :class="action"
                    >
                        {{ t('website.preview') }}
                    </a>
                    <button type="button" :class="action" @click="open(row)">
                        {{ t('website.content.edit') }}
                    </button>
                    <button
                        v-if="!row.isDefault"
                        type="button"
                        :class="[action, 'text-danger']"
                        @click="remove(row)"
                    >
                        {{ t('website.content.delete') }}
                    </button>
                </span>
            </template>
        </DataTable>
    </SectionCard>

    <div v-if="editing" ref="card">
        <SectionCard
            :title="
                editing === 'new'
                    ? t('website.languages.add')
                    : t('website.languages.editTitle', { name: editing.label })
            "
        >
            <form class="flex flex-col gap-4" novalidate @submit.prevent="save">
                <div class="grid gap-3 md:grid-cols-2">
                    <FormField
                        :label="`${t('website.languages.name')} *`"
                        for="lang-name"
                        :error="form.errors.name"
                    >
                        <FormInput
                            id="lang-name"
                            v-model="form.name"
                            :aria-invalid="Boolean(form.errors.name)"
                        />
                    </FormField>
                    <FormField
                        :label="t('website.languages.dialect')"
                        for="lang-dialect"
                        :error="form.errors.dialect"
                    >
                        <FormInput id="lang-dialect" v-model="form.dialect" />
                    </FormField>
                    <FormField
                        :label="`${t('website.languages.code')} *`"
                        for="lang-code"
                        :error="form.errors.code"
                    >
                        <FormInput
                            id="lang-code"
                            v-model="form.code"
                            dir="ltr"
                            :disabled="editing !== 'new'"
                            :aria-invalid="Boolean(form.errors.code)"
                        />
                        <p
                            v-if="editing === 'new'"
                            class="text-small font-medium text-ink-muted"
                        >
                            {{ t('website.languages.codeHint') }}
                        </p>
                    </FormField>
                    <FormField
                        :label="t('website.languages.fallback')"
                        for="lang-fallback"
                        :error="form.errors.fallback"
                    >
                        <FormSelect
                            id="lang-fallback"
                            v-model="form.fallback"
                            :options="fallbackOptions"
                        />
                    </FormField>
                    <FormField
                        :label="t('website.languages.direction')"
                        for="lang-direction"
                    >
                        <FormSelect
                            id="lang-direction"
                            v-model="form.direction"
                            :options="[
                                {
                                    value: 'rtl',
                                    label: t('website.languages.rtl'),
                                },
                                {
                                    value: 'ltr',
                                    label: t('website.languages.ltr'),
                                },
                            ]"
                        />
                    </FormField>
                    <FormField
                        :label="t('website.languages.digits')"
                        for="lang-digits"
                    >
                        <FormSelect
                            id="lang-digits"
                            v-model="form.digits"
                            :options="[
                                {
                                    value: 'arab',
                                    label: t('website.languages.arab'),
                                },
                                {
                                    value: 'latn',
                                    label: t('website.languages.latn'),
                                },
                            ]"
                        />
                    </FormField>
                    <SwitchField
                        v-model="form.isActive"
                        :label="t('website.languages.active')"
                        :error="form.errors.isActive"
                    />
                    <SwitchField
                        v-model="form.isDefault"
                        :label="t('website.languages.default')"
                        :error="form.errors.isDefault"
                    />
                </div>
                <div class="flex flex-wrap gap-3">
                    <AdminButton type="submit" :disabled="form.processing">
                        {{ t('website.save') }}
                    </AdminButton>
                    <AdminButton variant="secondary" @click="editing = null">
                        {{ t('website.cancel') }}
                    </AdminButton>
                </div>
            </form>
        </SectionCard>
    </div>

    <InfoBox
        :title="t('website.languages.helpTitle')"
        :body="t('website.languages.help')"
    />
</template>
