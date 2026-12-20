<script setup lang="ts">
import { Form, Head, setLayoutProps } from '@inertiajs/vue3';
import { computed, ref, watchEffect } from 'vue';
import AuthButton from '@/components/auth/AuthButton.vue';
import AuthField from '@/components/auth/AuthField.vue';
import AuthInput from '@/components/auth/AuthInput.vue';
import { useI18n } from '@/i18n';
import { store } from '@/routes/two-factor/login';

/**
 * Two-factor check (Figma 23:730) → overview.
 *
 * Fortify uses an authenticator app (TOTP), not the e-mailed code the design
 * describes, so the subtitle is adapted and the "resend in 24s" line becomes
 * the switch to a recovery code.
 */
const { t } = useI18n();

const useRecovery = ref(false);
const code = ref('');

// Accept Arabic-Indic digits (U+0660–U+0669) and spaces as typed on an Arabic keyboard.
const normalizedCode = computed(() =>
    code.value
        .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
        .replace(/\D/g, ''),
);

watchEffect(() =>
    setLayoutProps(
        useRecovery.value
            ? {
                  title: 'auth.twoFactor.recoveryTitle',
                  description: 'auth.twoFactor.recoverySubtitle',
              }
            : {
                  title: 'auth.twoFactor.title',
                  description: 'auth.twoFactor.subtitle',
              },
    ),
);

function toggle(clearErrors: () => void): void {
    useRecovery.value = !useRecovery.value;
    code.value = '';
    clearErrors();
}
</script>

<template>
    <Head :title="t('auth.twoFactor.title')" />

    <Form
        v-bind="store.form()"
        reset-on-error
        class="flex flex-col gap-4"
        @error="code = ''"
        #default="{ errors, processing, clearErrors }"
    >
        <AuthField
            v-if="!useRecovery"
            :label="t('auth.twoFactor.code')"
            for="code"
            :error="errors.code"
        >
            <input type="hidden" name="code" :value="normalizedCode" />
            <AuthInput
                id="code"
                v-model="code"
                inputmode="numeric"
                autocomplete="one-time-code"
                maxlength="11"
                required
                v-focus
                :placeholder="t('auth.twoFactor.codePlaceholder')"
                :aria-invalid="!!errors.code || undefined"
                class="tracking-[0.3em]"
            />
        </AuthField>

        <AuthField
            v-else
            :label="t('auth.twoFactor.recoveryCode')"
            for="recovery_code"
            :error="errors.recovery_code"
        >
            <AuthInput
                id="recovery_code"
                name="recovery_code"
                dir="ltr"
                autocomplete="one-time-code"
                required
                v-focus
                :aria-invalid="!!errors.recovery_code || undefined"
                class="rtl:text-right"
            />
        </AuthField>

        <button
            type="button"
            class="self-start text-label font-medium text-brand hover:underline"
            @click="toggle(clearErrors)"
        >
            {{
                useRecovery
                    ? t('auth.twoFactor.useApp')
                    : t('auth.twoFactor.useRecovery')
            }}
        </button>

        <AuthButton :processing="processing">
            {{ t('auth.twoFactor.submit') }}
        </AuthButton>
    </Form>
</template>
