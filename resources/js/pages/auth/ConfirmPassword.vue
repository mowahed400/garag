<script setup lang="ts">
import { Form, Head } from '@inertiajs/vue3';
import {
    index as confirmOptions,
    store as confirmStore,
} from '@/actions/Laravel/Passkeys/Http/Controllers/PasskeyConfirmationController';
import AuthButton from '@/components/auth/AuthButton.vue';
import AuthField from '@/components/auth/AuthField.vue';
import AuthInput from '@/components/auth/AuthInput.vue';
import PasskeyVerify from '@/components/PasskeyVerify.vue';
import { useI18n } from '@/i18n';
import { store } from '@/routes/password/confirm';

// Not in the design: Fortify's password confirmation (used when enabling
// two-factor or passkeys), shown in the same layout.
defineOptions({
    layout: {
        title: 'auth.confirm.title',
        description: 'auth.confirm.subtitle',
    },
});

const { t } = useI18n();
</script>

<template>
    <Head :title="t('auth.confirm.title')" />

    <PasskeyVerify
        :routes="{ options: confirmOptions(), submit: confirmStore() }"
        :label="t('auth.confirm.passkey')"
        :loading-label="t('auth.confirm.passkeyLoading')"
        :separator="t('auth.confirm.or')"
    />

    <Form
        v-bind="store.form()"
        reset-on-success
        v-slot="{ errors, processing }"
        class="flex flex-col gap-4"
    >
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
                autofocus
                autocomplete="current-password"
                :aria-invalid="!!errors.password || undefined"
            />
        </AuthField>

        <AuthButton
            :processing="processing"
            data-test="confirm-password-button"
        >
            {{ t('auth.confirm.submit') }}
        </AuthButton>
    </Form>
</template>
