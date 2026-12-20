<script setup lang="ts">
import { Form, Head } from '@inertiajs/vue3';
import AuthButton from '@/components/auth/AuthButton.vue';
import AuthField from '@/components/auth/AuthField.vue';
import AuthInput from '@/components/auth/AuthInput.vue';
import { useI18n } from '@/i18n';
import { store } from '@/routes/login';

// تسجيل الدخول (Figma 23:693) → التحقق الثنائي (if enabled) → نظرة عامة
defineOptions({
    layout: {
        title: 'auth.login.title',
        description: 'auth.login.subtitle',
        footnote: 'auth.login.forgot',
    },
});

defineProps<{ status?: string }>();

const { t } = useI18n();
</script>

<template>
    <Head :title="t('auth.login.title')" />

    <p v-if="status" class="text-label font-bold text-success">
        {{ status }}
    </p>

    <Form
        v-bind="store.form()"
        :reset-on-success="['password']"
        v-slot="{ errors, processing }"
        class="flex flex-col gap-4"
    >
        <AuthField
            :label="t('auth.login.email')"
            for="email"
            :error="errors.email"
        >
            <AuthInput
                id="email"
                type="email"
                name="email"
                dir="ltr"
                required
                v-focus
                autocomplete="email"
                :placeholder="t('auth.login.emailPlaceholder')"
                :aria-invalid="!!errors.email || undefined"
                class="rtl:text-right"
            />
        </AuthField>

        <AuthField
            :label="t('auth.login.password')"
            for="password"
            :error="errors.password"
        >
            <AuthInput
                id="password"
                type="password"
                name="password"
                required
                autocomplete="current-password"
                placeholder="••••••••••"
                :aria-invalid="!!errors.password || undefined"
            />
        </AuthField>

        <AuthButton :processing="processing" data-test="login-button">
            {{ t('auth.login.submit') }}
        </AuthButton>
    </Form>
</template>
