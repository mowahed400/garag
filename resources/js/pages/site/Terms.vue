<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import LegalArticle from '@/components/site/LegalArticle.vue';
import PageIntro from '@/components/site/PageIntro.vue';
import { useI18n } from '@/i18n';
import { termsSections } from '@/mocks/site';

// مَوقِف | شروط الاستخدام (12:60)
const { t } = useI18n();
</script>

<template>
    <Head :title="t('site.terms.title')" />

    <PageIntro
        :title="t('site.terms.title')"
        :subtitle="t('site.terms.subtitle')"
        :trail="[{ label: t('site.crumb.legal') }]"
    />

    <LegalArticle :sections="termsSections" />
</template>
