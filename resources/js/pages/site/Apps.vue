<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import AppCard from '@/components/site/AppCard.vue';
import PageIntro from '@/components/site/PageIntro.vue';
import { useI18n } from '@/i18n';
import { apps } from '@/mocks/site';

// Mawqif | Download the apps (14:304)
const { t } = useI18n();
</script>

<template>
    <Head :title="t('site.appsPage.title')" />

    <PageIntro
        :title="t('site.appsPage.title')"
        :subtitle="t('site.appsPage.subtitle')"
        :trail="[{ label: t('site.nav.apps') }]"
    />

    <div class="site-container grid gap-4 pt-[30px] pb-8 lg:grid-cols-2">
        <AppCard v-for="app in apps" :key="app.id" :app="app" />
    </div>
</template>
