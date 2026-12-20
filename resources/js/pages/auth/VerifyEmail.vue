<script setup lang="ts">
import { Form, Head, Link } from '@inertiajs/vue3';
import AuthButton from '@/components/auth/AuthButton.vue';
import { useI18n } from '@/i18n';
import { logout } from '@/routes';
import { send } from '@/routes/verification';

// Not in the design: Fortify's e-mail verification prompt, same layout.
defineOptions({
    layout: {
        title: 'auth.verify.title',
        description: 'auth.verify.subtitle',
    },
});

defineProps<{ status?: string }>();

const { t } = useI18n();
</script>

<template>
    <Head :title="t('auth.verify.title')" />

    <p
        v-if="status === 'verification-link-sent'"
        class="text-label font-bold text-success"
    >
        {{ t('auth.verify.sent') }}
    </p>

    <Form
        v-bind="send.form()"
        class="flex flex-col gap-4"
        v-slot="{ processing }"
    >
        <AuthButton :processing="processing">
            {{ t('auth.verify.resend') }}
        </AuthButton>
        <Link
            :href="logout()"
            as="button"
            class="self-start text-label font-medium text-brand hover:underline"
        >
            {{ t('shell.logout') }}
        </Link>
    </Form>
</template>
