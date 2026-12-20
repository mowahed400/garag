<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import AuthButton from '@/components/auth/AuthButton.vue';
import { useI18n } from '@/i18n';
import { login } from '@/routes';

// Splash screen (Figma 23:662) → login
defineOptions({
    layout: {
        title: 'auth.splash.title',
        description: 'auth.splash.subtitle',
    },
});

const { t } = useI18n();
</script>

<template>
    <Head :title="t('auth.splash.title')" />

    <AuthButton :href="login()">{{ t('auth.splash.start') }}</AuthButton>
</template>
