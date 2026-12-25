<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import LegalArticle from '@/components/site/LegalArticle.vue';
import PageIntro from '@/components/site/PageIntro.vue';
import { useSiteI18n } from '@/i18n/site';
import type { SiteSection } from '@/types/site';

// Mawqif | Privacy policy (12:57)
defineProps<{ sections: SiteSection[] }>();

const { t } = useSiteI18n();
</script>

<template>
    <Head :title="t('site.privacy.title')" />

    <PageIntro
        :title="t('site.privacy.title')"
        :subtitle="t('site.privacy.subtitle')"
        :trail="[{ label: t('site.crumb.legal') }]"
    />

    <LegalArticle :sections="sections" />
</template>
