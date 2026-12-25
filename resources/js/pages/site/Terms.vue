<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import LegalArticle from '@/components/site/LegalArticle.vue';
import PageIntro from '@/components/site/PageIntro.vue';
import { useSiteI18n } from '@/i18n/site';
import type { SiteSection } from '@/types/site';

// Mawqif | Terms of use (12:60)
defineProps<{ sections: SiteSection[] }>();

const { t } = useSiteI18n();
</script>

<template>
    <Head :title="t('site.terms.title')" />

    <PageIntro
        :title="t('site.terms.title')"
        :subtitle="t('site.terms.subtitle')"
        :trail="[{ label: t('site.crumb.legal') }]"
    />

    <LegalArticle :sections="sections" />
</template>
