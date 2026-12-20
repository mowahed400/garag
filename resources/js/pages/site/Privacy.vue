<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import LegalArticle from '@/components/site/LegalArticle.vue';
import PageIntro from '@/components/site/PageIntro.vue';
import { useI18n } from '@/i18n';
import { privacySections } from '@/mocks/site';

// Mawqif | Privacy policy (12:57)
const { t } = useI18n();
</script>

<template>
    <Head :title="t('site.privacy.title')" />

    <PageIntro
        :title="t('site.privacy.title')"
        :subtitle="t('site.privacy.subtitle')"
        :trail="[{ label: t('site.crumb.legal') }]"
    />

    <LegalArticle :sections="privacySections" />
</template>
