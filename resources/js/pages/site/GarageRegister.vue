<script setup lang="ts">
import { Head, Link, useForm } from '@inertiajs/vue3';
import { ref } from 'vue';
import PageIntro from '@/components/site/PageIntro.vue';
import PortalAside from '@/components/site/PortalAside.vue';
import SiteButton from '@/components/site/SiteButton.vue';
import SiteCard from '@/components/site/SiteCard.vue';
import SiteField from '@/components/site/SiteField.vue';
import SiteInput from '@/components/site/SiteInput.vue';
import SiteSelect from '@/components/site/SiteSelect.vue';
import { useSiteI18n } from '@/i18n/site';
import { garageLogin } from '@/navigation/site';
import { store } from '@/routes/site/garage/register';

/**
 * Mawqif | Register (12:51). The request is validated by the server, with
 * messages in the visitor's dialect, and reviewed in the dashboard.
 */
defineProps<{ governorates: { value: string; label: string }[] }>();

const { t } = useSiteI18n();

const fields = useForm({
    name: '',
    phone: '',
    garage_name: '',
    governorate: '',
    address: '',
    password: '',
    confirm: '',
    agree: false,
});

const submitted = ref(false);

function submit(): void {
    submitted.value = false;
    fields.submit(store(), {
        preserveScroll: true,
        onSuccess: () => {
            fields.reset();
            submitted.value = true;
        },
    });
}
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
        <SiteCard class="rounded-[17px] p-5 md:px-[29px] md:py-[25px]">
            <form
                class="flex flex-col gap-3.5"
                novalidate
                @submit.prevent="submit"
            >
                <!-- Account type choice: one type in the design -->
                <div
                    class="flex items-start gap-3 rounded-[10px] border border-[#75b58d] bg-site-green-soft px-3.5 py-2.5"
                >
                    <span
                        class="mt-1.5 size-3.5 shrink-0 rounded-full bg-site-green"
                        aria-hidden="true"
                    />
                    <div>
                        <p
                            class="text-lg leading-[1.32] font-bold text-site-green"
                        >
                            {{ t('site.register.accountType') }}
                        </p>
                        <p
                            class="text-[15px] leading-[1.32] font-medium text-site-muted"
                        >
                            {{ t('site.register.accountTypeHint') }}
                        </p>
                    </div>
                </div>

                <hr class="border-site-line" />

                <h2 class="text-[21px] leading-[1.32] font-bold text-site-ink">
                    {{ t('site.register.section') }}
                </h2>

                <div class="grid gap-3.5 md:grid-cols-2 md:gap-x-3">
                    <SiteField
                        v-slot="{ id, invalid, describedBy }"
                        :label="t('site.register.name')"
                        :error="fields.errors.name"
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
                        :error="fields.errors.phone"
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
                            class="text-start"
                            :placeholder="t('site.register.phonePlaceholder')"
                        />
                    </SiteField>
                    <SiteField
                        v-slot="{ id, invalid, describedBy }"
                        :label="t('site.register.garageName')"
                        :error="fields.errors.garage_name"
                    >
                        <SiteInput
                            :id="id"
                            v-model="fields.garage_name"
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
                        :error="fields.errors.governorate"
                    >
                        <SiteSelect
                            :id="id"
                            v-model="fields.governorate"
                            :invalid="invalid"
                            :aria-describedby="describedBy"
                            :options="governorates"
                            :placeholder="
                                t('site.register.governoratePlaceholder')
                            "
                        />
                    </SiteField>
                    <SiteField
                        v-slot="{ id, invalid, describedBy }"
                        :label="t('site.register.address')"
                        :error="fields.errors.address"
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
                        :error="fields.errors.password"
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
                        :error="fields.errors.confirm"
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
                        class="flex cursor-pointer items-center gap-2.5 text-[15px] font-medium text-site-muted"
                    >
                        <input
                            v-model="fields.agree"
                            type="checkbox"
                            class="size-[18px] rounded-[5px] accent-site-green"
                            :aria-invalid="
                                Boolean(fields.errors.agree) || undefined
                            "
                        />
                        {{ t('site.register.agree') }}
                    </label>
                    <p
                        v-if="fields.errors.agree"
                        class="mt-1 text-sm font-medium text-danger"
                    >
                        {{ fields.errors.agree }}
                    </p>
                </div>

                <p
                    v-if="submitted"
                    role="status"
                    class="rounded-[10px] bg-site-green-soft px-3 py-2.5 text-base font-bold text-site-green"
                >
                    {{ t('site.register.sent') }}
                </p>

                <SiteButton
                    type="submit"
                    block
                    class="text-lg disabled:opacity-60"
                    :disabled="fields.processing"
                >
                    {{ t('site.register.submit') }}
                </SiteButton>

                <p class="text-center text-base font-bold text-site-green">
                    {{ t('site.register.haveAccount') }}
                    <Link :href="garageLogin()" class="hover:underline">
                        {{ t('site.register.loginLink') }}
                    </Link>
                </p>
            </form>
        </SiteCard>
    </div>
</template>
