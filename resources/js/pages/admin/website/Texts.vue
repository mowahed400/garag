<script setup lang="ts">
import { Head, router, useForm } from '@inertiajs/vue3';
import { computed, watch } from 'vue';
import AdminButton from '@/components/admin/AdminButton.vue';
import FormField from '@/components/admin/FormField.vue';
import FormInput from '@/components/admin/FormInput.vue';
import FormSelect from '@/components/admin/FormSelect.vue';
import InfoBox from '@/components/admin/InfoBox.vue';
import SectionCard from '@/components/admin/SectionCard.vue';
import StatusBadge from '@/components/admin/StatusBadge.vue';
import FormTextarea from '@/components/admin/website/FormTextarea.vue';
import WebsiteHeader from '@/components/admin/website/WebsiteHeader.vue';
import { useUnsavedGuard } from '@/composables/useUnsavedGuard';
import { useI18n } from '@/i18n';
import type { TranslationKey } from '@/i18n';
import { edit, update } from '@/routes/website/texts';
import type { WebsiteLocale } from '@/types/website';

/** Website setup · interface texts, per language and website section. */
type Text = {
    key: string;
    value: string;
    /** Changed in the dashboard (differs from the shipped wording). */
    edited: boolean;
    original: string | null;
    /** Shown to visitors when this language has no text of its own. */
    inherited: string;
};

const props = defineProps<{
    locale: WebsiteLocale;
    locales: WebsiteLocale[];
    group: string;
    groups: string[];
    texts: Text[];
}>();

defineOptions({ layout: { breadcrumbs: ['nav.website'] } });

const { t } = useI18n();

const valuesOf = (texts: Text[]) =>
    Object.fromEntries(texts.map((text) => [text.key, text.value]));

const form = useForm({ values: valuesOf(props.texts) });

// Another language or section, or fresh values after saving.
watch(
    () => props.texts,
    (texts) => {
        form.defaults({ values: valuesOf(texts) });
        form.reset();
    },
);

const changed = computed(() =>
    props.texts.filter((text) => form.values[text.key] !== text.value),
);
useUnsavedGuard(() => changed.value.length > 0);

const localeOptions = computed(() =>
    props.locales.map(({ code, label }) => ({ value: code, label })),
);
const groupOptions = computed(() =>
    props.groups.map((group) => ({
        value: group,
        label: t(`website.group.${group}` as TranslationKey),
    })),
);

function open(query: { locale?: string; group?: string }): void {
    router.get(
        edit.url({
            query: { locale: props.locale.code, group: props.group, ...query },
        }),
        {},
        { preserveScroll: true, preserveState: true },
    );
}

function save(): void {
    form.transform(({ values }) => ({
        locale: props.locale.code,
        texts: changed.value.map(({ key }) => ({ key, value: values[key] })),
    })).submit(update(), { preserveScroll: true });
}

const isLong = (text: Text) =>
    Math.max(text.value.length, text.inherited.length) > 70;
</script>

<template>
    <Head :title="t('nav.website')" />

    <WebsiteHeader
        :subtitle="t('website.texts.subtitle')"
        :preview-locale="locale.code"
    />

    <SectionCard>
        <div class="grid gap-3 md:grid-cols-2">
            <FormField :label="t('website.locale')" for="texts-locale">
                <FormSelect
                    id="texts-locale"
                    :model-value="locale.code"
                    :options="localeOptions"
                    @update:model-value="open({ locale: $event })"
                />
            </FormField>
            <FormField :label="t('website.texts.group')" for="texts-group">
                <FormSelect
                    id="texts-group"
                    :model-value="group"
                    :options="groupOptions"
                    @update:model-value="open({ group: $event })"
                />
            </FormField>
        </div>
    </SectionCard>

    <form class="flex flex-col gap-4" @submit.prevent="save">
        <SectionCard :title="t(`website.group.${group}` as TranslationKey)">
            <ul class="flex flex-col divide-y divide-line">
                <li
                    v-for="text in texts"
                    :key="text.key"
                    class="flex flex-col gap-1.5 py-3 first:pt-0 last:pb-0"
                >
                    <div class="flex flex-wrap items-center gap-2">
                        <label
                            :for="text.key"
                            class="text-small font-bold break-all text-ink-muted"
                            dir="ltr"
                        >
                            {{ text.key.replace(/^site\./, '') }}
                        </label>
                        <StatusBadge
                            v-if="text.edited"
                            :label="t('website.texts.edited')"
                            tone="brand"
                        />
                        <StatusBadge
                            v-else-if="!form.values[text.key]"
                            :label="t('website.texts.fallback')"
                        />
                        <button
                            v-if="
                                text.original !== null &&
                                form.values[text.key] !== text.original
                            "
                            type="button"
                            class="ms-auto text-small font-bold text-brand hover:underline"
                            @click="form.values[text.key] = text.original"
                        >
                            {{ t('website.texts.reset') }}
                        </button>
                    </div>
                    <component
                        :is="isLong(text) ? FormTextarea : FormInput"
                        :id="text.key"
                        v-model="form.values[text.key]"
                        :dir="locale.direction"
                        :lang="locale.code"
                        :placeholder="text.original ?? text.inherited"
                    />
                    <p
                        v-if="locale.fallback && text.inherited !== text.value"
                        class="text-small font-medium text-ink-muted"
                    >
                        {{
                            locales.find((l) => l.code === locale.fallback)
                                ?.label
                        }}: <bdi>{{ text.inherited }}</bdi>
                    </p>
                </li>
            </ul>
        </SectionCard>

        <!-- Stays in view while editing a long section -->
        <div
            class="sticky bottom-3 z-10 flex flex-wrap items-center gap-3 rounded-card border border-line bg-white p-3 shadow-lg"
        >
            <AdminButton
                type="submit"
                :disabled="!changed.length || form.processing"
            >
                {{ t('website.save') }}
            </AdminButton>
            <p
                v-if="changed.length"
                class="text-label font-medium text-ink-muted"
                role="status"
            >
                {{ t('website.texts.changes', { count: changed.length }) }}
            </p>
        </div>
    </form>

    <InfoBox
        :title="t('website.texts.helpTitle')"
        :body="t('website.texts.help')"
    />
</template>
