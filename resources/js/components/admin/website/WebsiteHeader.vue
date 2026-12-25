<script setup lang="ts">
import { computed } from 'vue';
import PageHeader from '@/components/admin/PageHeader.vue';
import TabNav from '@/components/admin/TabNav.vue';
import { useCurrentUrl } from '@/composables/useCurrentUrl';
import { useI18n } from '@/i18n';
import { home } from '@/routes';
import { index as applications } from '@/routes/website/applications';
import { index as content } from '@/routes/website/content';
import { index as languages } from '@/routes/website/languages';
import { edit as texts } from '@/routes/website/texts';

/** Title, preview link and tabs shared by the website setup screens. */
defineProps<{
    subtitle: string;
    /** Locale the preview opens in; the visitor's saved one if omitted. */
    previewLocale?: string;
}>();

const { t } = useI18n();
const { currentUrl } = useCurrentUrl();

const tabs = computed(() => [
    { label: t('website.tab.texts'), href: texts() },
    {
        label: t('website.tab.content'),
        href: content('governorates'),
        active: currentUrl.value.startsWith('/website/content'),
    },
    { label: t('website.tab.languages'), href: languages() },
    { label: t('website.tab.applications'), href: applications() },
]);
</script>

<template>
    <PageHeader :title="t('nav.website')" :subtitle="subtitle">
        <template #actions>
            <slot name="actions" />
            <!-- A normal link: the website opens in its own tab -->
            <a
                :href="
                    home.url(
                        previewLocale
                            ? { query: { lang: previewLocale } }
                            : undefined,
                    )
                "
                target="_blank"
                class="inline-flex shrink-0 items-center rounded-control border border-line bg-white px-[15px] py-[9px] text-control font-bold text-ink hover:bg-canvas"
            >
                {{ t('website.preview') }}
            </a>
        </template>
    </PageHeader>
    <TabNav :items="tabs" :label="t('nav.website')" />
</template>
