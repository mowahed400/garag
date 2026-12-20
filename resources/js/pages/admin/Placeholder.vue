<script setup lang="ts">
import { Head, setLayoutProps } from '@inertiajs/vue3';
import { watchEffect } from 'vue';
import EmptyPlaceholder from '@/components/admin/EmptyPlaceholder.vue';
import PageHeader from '@/components/admin/PageHeader.vue';
import type { TranslationKey } from '@/i18n';
import { useI18n } from '@/i18n';

/** Stand-in for screens that are not built yet (see the checklist). */
const props = defineProps<{ navKey: TranslationKey }>();

const { t } = useI18n();

watchEffect(() => setLayoutProps({ breadcrumbs: [props.navKey] }));
</script>

<template>
    <Head :title="t(navKey)" />

    <PageHeader :title="t(navKey)" />
    <EmptyPlaceholder
        :title="t('placeholder.title')"
        :body="t('placeholder.body')"
    />
</template>
