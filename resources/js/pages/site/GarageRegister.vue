<script setup lang="ts">
import { Head, Link } from '@inertiajs/vue3';
import PageIntro from '@/components/site/PageIntro.vue';
import PortalAside from '@/components/site/PortalAside.vue';
import SiteButton from '@/components/site/SiteButton.vue';
import SiteCard from '@/components/site/SiteCard.vue';
import SiteField from '@/components/site/SiteField.vue';
import SiteInput from '@/components/site/SiteInput.vue';
import SiteSelect from '@/components/site/SiteSelect.vue';
import { isIraqiMobile, useDemoForm } from '@/composables/useDemoForm';
import { useI18n } from '@/i18n';
import { governorates } from '@/mocks/common';
import { garageLogin } from '@/navigation/site';

/**
 * Mawqif | Register (12:51). Static: the request is validated in the browser
 * and a demo confirmation is shown; nothing is stored.
 */
const { t, tl } = useI18n();

const governorateOptions = (
    ['baghdad', 'basra', 'nineveh', 'erbil'] as const
).map((slug) => ({ value: slug, label: tl(governorates[slug]) }));

const required = (value: string | boolean) =>
    value ? null : ('site.form.required' as const);

const { fields, errors, submitted, submit } = useDemoForm(
    {
        name: '',
        phone: '',
        garageName: '',
        governorate: '',
        address: '',
        password: '',
        confirm: '',
        agree: false,
    },
    {
        name: required,
        phone: (value) =>
            !value
                ? 'site.form.required'
                : isIraqiMobile(String(value))
                  ? null
                  : 'site.form.phone',
        garageName: required,
        governorate: required,
        address: required,
        password: (value) =>
            !value
                ? 'site.form.required'
                : String(value).length >= 8
                  ? null
                  : 'site.form.passwordLength',
        confirm: (value, form) =>
            !value
                ? 'site.form.required'
                : value === form.password
                  ? null
                  : 'site.form.passwordMatch',
        agree: (value) => (value ? null : 'site.form.agree'),
    },
);

const error = (key: keyof typeof errors) =>
    errors[key] ? t(errors[key]!) : undefined;
</script>

<template>
    <Head :title="t('site.register.title')" />

    <PageIntro
        :title="t('site.register.title')"
        :subtitle="t('site.register.subtitle')"
        :trail="[{ label: t('site.crumb.garagePortal') }]"
    />

    <div
        class="site-container grid items-start gap-6 pt-8 pb-8 lg:grid-cols-[355px_1fr]"
    >
        <PortalAside
            :title="t('site.register.asideTitle')"
            :body="t('site.register.asideBody')"
            :switch-label="t('site.register.asideHaveAccount')"
            :switch-href="garageLogin()"
            class="max-lg:order-last"
        />

        <!-- Create account -->
        <SiteCard class="p-5 md:px-[29px] md:py-[25px]">
            <form
                class="flex flex-col gap-3.5"
                novalidate
                @submit.prevent="submit"
            >
                <!-- Account type choice: one type in the design -->
                <div
                    class="flex items-start gap-3 rounded-site-tile border border-site-green bg-site-green-tint px-3.5 py-2.5"
                >
                    <span
                        class="mt-1 grid size-[18px] shrink-0 place-items-center rounded-full border-2 border-site-green"
                        aria-hidden="true"
                    >
                        <span class="size-2 rounded-full bg-site-green" />
                    </span>
                    <div>
                        <p
                            class="text-[19px] leading-[1.32] font-bold text-site-ink"
                        >
                            {{ t('site.register.accountType') }}
                        </p>
                        <p
                            class="text-base leading-[1.32] font-medium text-site-muted"
                        >
                            {{ t('site.register.accountTypeHint') }}
                        </p>
                    </div>
                </div>

                <hr class="border-site-line" />

                <h2 class="text-[22px] leading-[1.32] font-bold text-site-ink">
                    {{ t('site.register.section') }}
                </h2>

                <div class="grid gap-3.5 md:grid-cols-2 md:gap-x-3">
                    <SiteField
                        v-slot="{ id, invalid, describedBy }"
                        :label="t('site.register.name')"
                        :error="error('name')"
                    >
                        <SiteInput
                            :id="id"
                            v-model="fields.name"
                            :invalid="invalid"
                            :aria-describedby="describedBy"
                            autocomplete="name"
                            :placeholder="t('site.register.namePlaceholder')"
                        />
                    </SiteField>
                    <SiteField
                        v-slot="{ id, invalid, describedBy }"
                        :label="t('site.register.phone')"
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
                        :label="t('site.register.garageName')"
                        :error="error('garageName')"
                    >
                        <SiteInput
                            :id="id"
                            v-model="fields.garageName"
                            :invalid="invalid"
                            :aria-describedby="describedBy"
                            :placeholder="
                                t('site.register.garageNamePlaceholder')
                            "
                        />
                    </SiteField>
                    <SiteField
                        v-slot="{ id, invalid, describedBy }"
                        :label="t('site.register.governorate')"
                        :error="error('governorate')"
                    >
                        <SiteSelect
                            :id="id"
                            v-model="fields.governorate"
                            :invalid="invalid"
                            :aria-describedby="describedBy"
                            :options="governorateOptions"
                            :placeholder="
                                t('site.register.governoratePlaceholder')
                            "
                        />
                    </SiteField>
                    <SiteField
                        v-slot="{ id, invalid, describedBy }"
                        :label="t('site.register.address')"
                        :error="error('address')"
                        class="md:col-span-2"
                    >
                        <SiteInput
                            :id="id"
                            v-model="fields.address"
                            :invalid="invalid"
                            :aria-describedby="describedBy"
                            autocomplete="street-address"
                            :placeholder="t('site.register.addressPlaceholder')"
                        />
                    </SiteField>
                    <SiteField
                        v-slot="{ id, invalid, describedBy }"
                        :label="t('site.register.password')"
                        :error="error('password')"
                    >
                        <SiteInput
                            :id="id"
                            v-model="fields.password"
                            :invalid="invalid"
                            :aria-describedby="describedBy"
                            type="password"
                            autocomplete="new-password"
                            :placeholder="
                                t('site.register.passwordPlaceholder')
                            "
                        />
                    </SiteField>
                    <SiteField
                        v-slot="{ id, invalid, describedBy }"
                        :label="t('site.register.confirm')"
                        :error="error('confirm')"
                    >
                        <SiteInput
                            :id="id"
                            v-model="fields.confirm"
                            :invalid="invalid"
                            :aria-describedby="describedBy"
                            type="password"
                            autocomplete="new-password"
                            :placeholder="t('site.register.confirmPlaceholder')"
                        />
                    </SiteField>
                </div>

                <div>
                    <label
                        class="flex cursor-pointer items-center gap-2.5 text-base font-medium text-site-ink"
                    >
                        <input
                            v-model="fields.agree"
                            type="checkbox"
                            class="size-[18px] rounded-[5px] accent-site-green"
                            :aria-invalid="Boolean(errors.agree) || undefined"
                        />
                        {{ t('site.register.agree') }}
                    </label>
                    <p
                        v-if="errors.agree"
                        class="mt-1 text-sm font-medium text-danger"
                    >
                        {{ t(errors.agree) }}
                    </p>
                </div>

                <p
                    v-if="submitted"
                    role="status"
                    class="rounded-[10px] bg-site-green-soft px-3 py-2.5 text-base font-bold text-site-green"
                >
                    {{ t('site.register.sent') }}
                </p>

                <SiteButton type="submit" block class="text-lg">
                    {{ t('site.register.submit') }}
                </SiteButton>

                <p class="text-center text-[17px] font-medium text-site-muted">
                    {{ t('site.register.haveAccount') }}
                    <Link
                        :href="garageLogin()"
                        class="font-bold text-site-green hover:underline"
                    >
                        {{ t('site.register.loginLink') }}
                    </Link>
                </p>
            </form>
        </SiteCard>
    </div>
</template>
