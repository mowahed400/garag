<script setup lang="ts">
import { Head, useForm } from '@inertiajs/vue3';
import { computed, nextTick, ref } from 'vue';
import AdminButton from '@/components/admin/AdminButton.vue';
import FormField from '@/components/admin/FormField.vue';
import FormInput from '@/components/admin/FormInput.vue';
import FormSelect from '@/components/admin/FormSelect.vue';
import PageHeader from '@/components/admin/PageHeader.vue';
import SectionCard from '@/components/admin/SectionCard.vue';
import FormTextarea from '@/components/admin/website/FormTextarea.vue';
import SwitchField from '@/components/admin/website/SwitchField.vue';
import SiteIcon from '@/components/site/SiteIcon.vue';
import type { SiteIconName } from '@/components/site/SiteIcon.vue';
import { useUnsavedGuard } from '@/composables/useUnsavedGuard';
import { useI18n } from '@/i18n';
import type { TranslationKey } from '@/i18n';
import { index, store, update } from '@/routes/website/content';
import type { WebsiteField, WebsiteLocale } from '@/types/website';

/**
 * Website setup · add or edit one content item. The fields come from the
 * server (App\Site\ContentTypes), so every content type shares this screen.
 */
type Setting = string | number | boolean | null;

const props = defineProps<{
    type: string;
    id: number | null;
    fields: WebsiteField[];
    translations: Record<string, Record<string, string>>;
    settings: Record<string, Setting>;
    isActive: boolean;
    /** `chain`: where a missing text is looked up, starting with itself. */
    locales: (WebsiteLocale & { chain: string[] })[];
    defaultLocale: string;
    governorates: { value: string; label: string }[];
}>();

defineOptions({ layout: { breadcrumbs: ['nav.website'] } });

const { t } = useI18n();

const form = useForm({
    // Copied, so editing never writes into the page props.
    translations: Object.fromEntries(
        Object.entries(props.translations).map(([code, texts]) => [
            code,
            { ...texts },
        ]),
    ),
    settings: { ...props.settings },
    isActive: props.isActive,
});
useUnsavedGuard(() => form.isDirty && !form.processing);

const active = ref(props.defaultLocale);
const locale = computed(() =>
    props.locales.find((item) => item.code === active.value)!,
);

const textFields = computed(() => props.fields.filter((f) => f.translatable));
const settingFields = computed(() =>
    props.fields.filter((f) => !f.translatable),
);

const typeLabel = computed(() =>
    t(`website.type.${props.type}` as TranslationKey),
);
const label = (field: WebsiteField) =>
    t(`website.field.${field.name}` as TranslationKey);
const hint = (field: WebsiteField) =>
    field.hint && field.name !== 'code'
        ? t(`website.hint.${field.name}` as TranslationKey)
        : undefined;

const errors = computed(() => form.errors as Record<string, string>);
const localeHasError = (code: string) =>
    Object.keys(errors.value).some((key) =>
        key.startsWith(`translations.${code}.`),
    );

/** The text visitors get while the field is empty in this language. */
function inherited(field: string): string {
    const source = locale.value.chain
        .slice(1)
        .find((code) => form.translations[code]?.[field]);

    return source ? form.translations[source][field] : '';
}

function options(field: WebsiteField) {
    if (field.name === 'governorate_id') {
        return props.governorates;
    }

    const items = field.options.map((value) => ({
        value,
        label: t(`website.option.${value}` as TranslationKey),
    }));

    return field.required
        ? items
        : [{ value: '', label: t('website.option.none') }, ...items];
}

function save(): void {
    form.submit(
        props.id
            ? update({ type: props.type, id: props.id })
            : store(props.type),
        {
            preserveScroll: true,
            onError: async () => {
                // Open the language that has the problem, then focus the field.
                const failed = props.locales.find(({ code }) =>
                    localeHasError(code),
                );

                if (failed && !localeHasError(active.value)) {
                    active.value = failed.code;
                }

                await nextTick();
                document
                    .querySelector<HTMLElement>('[aria-invalid="true"]')
                    ?.focus();
            },
        },
    );
}
</script>

<template>
    <Head :title="`${typeLabel} · ${t('nav.website')}`" />

    <PageHeader
        :title="
            t(id ? 'website.content.editTitle' : 'website.content.newTitle', {
                type: typeLabel,
            })
        "
        :subtitle="t('website.content.formSubtitle')"
    />

    <form class="flex flex-col gap-4" novalidate @submit.prevent="save">
        <SectionCard
            :title="t('website.content.translations')"
            :subtitle="t('website.content.translationsHint')"
        >
            <div
                class="flex flex-wrap gap-2"
                role="group"
                :aria-label="t('website.locale')"
            >
                <button
                    v-for="item in locales"
                    :key="item.code"
                    type="button"
                    class="inline-flex items-center gap-1.5 rounded-chip border px-3 py-1.5 text-label font-bold"
                    :class="[
                        item.code === active
                            ? 'bg-brand-soft text-brand'
                            : 'bg-white text-ink hover:bg-canvas',
                        localeHasError(item.code)
                            ? 'border-danger'
                            : 'border-line',
                    ]"
                    :aria-pressed="item.code === active"
                    @click="active = item.code"
                >
                    {{ item.label }}
                </button>
            </div>

            <div class="grid gap-3 md:grid-cols-2">
                <FormField
                    v-for="field in textFields"
                    :key="`${active}-${field.name}`"
                    :label="
                        label(field) +
                        (field.required && active === defaultLocale ? ' *' : '')
                    "
                    :for="`text-${field.name}`"
                    :error="errors[`translations.${active}.${field.name}`]"
                    :class="field.type === 'textarea' && 'md:col-span-2'"
                >
                    <component
                        :is="
                            field.type === 'textarea' ? FormTextarea : FormInput
                        "
                        :id="`text-${field.name}`"
                        v-model="form.translations[active][field.name]"
                        :dir="locale.direction"
                        :lang="active"
                        :placeholder="inherited(field.name)"
                        :aria-invalid="
                            Boolean(
                                errors[`translations.${active}.${field.name}`],
                            )
                        "
                    />
                </FormField>
            </div>
        </SectionCard>

        <SectionCard :title="t('website.content.settings')">
            <div class="grid gap-x-3 gap-y-4 md:grid-cols-2">
                <template v-for="field in settingFields" :key="field.name">
                    <SwitchField
                        v-if="field.type === 'toggle'"
                        :model-value="Boolean(form.settings[field.name])"
                        :label="label(field)"
                        :hint="hint(field)"
                        :error="errors[`settings.${field.name}`]"
                        @update:model-value="form.settings[field.name] = $event"
                    />
                    <FormField
                        v-else
                        :label="label(field) + (field.required ? ' *' : '')"
                        :for="`setting-${field.name}`"
                        :error="errors[`settings.${field.name}`]"
                        :class="field.type === 'icon' && 'md:col-span-2'"
                    >
                        <div
                            v-if="field.type === 'icon'"
                            class="flex flex-wrap gap-2"
                            role="group"
                            :aria-label="label(field)"
                        >
                            <button
                                v-for="icon in field.options"
                                :key="icon"
                                type="button"
                                class="grid size-11 place-items-center rounded-chip border"
                                :class="
                                    form.settings[field.name] === icon
                                        ? 'border-brand bg-brand-soft text-brand'
                                        : 'border-line bg-canvas text-ink-muted hover:text-ink'
                                "
                                :aria-label="icon"
                                :aria-pressed="
                                    form.settings[field.name] === icon
                                "
                                @click="form.settings[field.name] = icon"
                            >
                                <SiteIcon :name="icon as SiteIconName" />
                            </button>
                        </div>
                        <FormSelect
                            v-else-if="field.type === 'select'"
                            :id="`setting-${field.name}`"
                            :model-value="
                                String(form.settings[field.name] ?? '')
                            "
                            :options="options(field)"
                            :aria-invalid="
                                Boolean(errors[`settings.${field.name}`])
                            "
                            @update:model-value="
                                form.settings[field.name] = $event || null
                            "
                        />
                        <FormInput
                            v-else
                            :id="`setting-${field.name}`"
                            :model-value="
                                (form.settings[field.name] as
                                    | string
                                    | number
                                    | null) ?? ''
                            "
                            :type="field.type === 'number' ? 'number' : 'text'"
                            :inputmode="
                                field.type === 'url' ? 'url' : undefined
                            "
                            dir="ltr"
                            :aria-invalid="
                                Boolean(errors[`settings.${field.name}`])
                            "
                            @update:model-value="
                                form.settings[field.name] = $event ?? null
                            "
                        />
                        <p
                            v-if="hint(field)"
                            class="text-small font-medium text-ink-muted"
                        >
                            {{ hint(field) }}
                        </p>
                    </FormField>
                </template>
                <SwitchField
                    v-model="form.isActive"
                    :label="t('website.content.isActive')"
                />
            </div>
        </SectionCard>

        <div class="flex flex-wrap gap-3">
            <AdminButton type="submit" :disabled="form.processing">
                {{ t('website.save') }}
            </AdminButton>
            <AdminButton variant="secondary" :href="index(type)">
                {{ t('website.cancel') }}
            </AdminButton>
        </div>
    </form>
</template>
