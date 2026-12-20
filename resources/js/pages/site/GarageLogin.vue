<script setup lang="ts">
import { Head, Link } from '@inertiajs/vue3';
import PageIntro from '@/components/site/PageIntro.vue';
import PortalAside from '@/components/site/PortalAside.vue';
import SiteButton from '@/components/site/SiteButton.vue';
import SiteCard from '@/components/site/SiteCard.vue';
import SiteField from '@/components/site/SiteField.vue';
import SiteInput from '@/components/site/SiteInput.vue';
import { isIraqiMobile, useDemoForm } from '@/composables/useDemoForm';
import { useI18n } from '@/i18n';
import { garageRegister } from '@/navigation/site';

/**
 * Mawqif | Garage login (12:54). Static: the garage dashboard is not part of
 * this project, so a valid form shows a demo notice. "Forgot password?" has
 * no screen in the design and stays inactive.
 */
const { t } = useI18n();

const { fields, errors, submitted, submit } = useDemoForm(
    { phone: '', password: '' },
    {
        phone: (value) =>
            !value
                ? 'site.form.required'
                : isIraqiMobile(String(value))
                  ? null
                  : 'site.form.phone',
        password: (value) => (value ? null : 'site.form.required'),
    },
);

const error = (key: keyof typeof errors) =>
    errors[key] ? t(errors[key]!) : undefined;
</script>

<template>
    <Head :title="t('site.login.title')" />

    <PageIntro
        :title="t('site.login.title')"
        :subtitle="t('site.login.subtitle')"
        :trail="[{ label: t('site.crumb.garagePortal') }]"
    />

    <div
        class="site-container grid items-start gap-6 pt-8 pb-8 lg:grid-cols-[355px_1fr]"
    >
        <PortalAside
            :title="t('site.login.asideTitle')"
            :body="t('site.login.asideBody')"
            :switch-label="t('site.login.asideNoAccount')"
            :switch-href="garageRegister()"
            class="max-lg:order-last"
        />

        <!-- Sign in to the garage account -->
        <SiteCard class="p-5 md:px-[29px] md:py-[25px]">
            <form
                class="flex flex-col gap-3.5"
                novalidate
                @submit.prevent="submit"
            >
                <SiteField
                    v-slot="{ id, invalid, describedBy }"
                    :label="t('site.login.phone')"
                    :error="error('phone')"
                >
                    <SiteInput
                        :id="id"
                        v-model="fields.phone"
                        :invalid="invalid"
                        :aria-describedby="describedBy"
                        type="tel"
                        inputmode="tel"
                        autocomplete="tel"
                        dir="ltr"
                        class="text-start rtl:text-right"
                        :placeholder="t('site.register.phonePlaceholder')"
                    />
                </SiteField>
                <SiteField
                    v-slot="{ id, invalid, describedBy }"
                    :label="t('site.login.password')"
                    :error="error('password')"
                >
                    <SiteInput
                        :id="id"
                        v-model="fields.password"
                        :invalid="invalid"
                        :aria-describedby="describedBy"
                        type="password"
                        autocomplete="current-password"
                        :placeholder="t('site.login.passwordPlaceholder')"
                    />
                </SiteField>

                <button
                    type="button"
                    class="cursor-not-allowed self-end text-[17px] font-bold text-site-green"
                    aria-disabled="true"
                >
                    {{ t('site.login.forgot') }}
                </button>

                <p
                    v-if="submitted"
                    role="status"
                    class="rounded-[10px] bg-site-green-soft px-3 py-2.5 text-base font-bold text-site-green"
                >
                    {{ t('site.login.sent') }}
                </p>

                <SiteButton type="submit" block class="text-lg">
                    {{ t('site.login.submit') }}
                </SiteButton>

                <hr class="border-site-line" />

                <p class="text-center text-[17px] font-medium text-site-muted">
                    {{ t('site.login.noAccount') }}
                    <Link
                        :href="garageRegister()"
                        class="font-bold text-site-green hover:underline"
                    >
                        {{ t('site.login.registerLink') }}
                    </Link>
                </p>
            </form>
        </SiteCard>
    </div>
</template>
