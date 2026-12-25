<script setup lang="ts">
import { Link } from '@inertiajs/vue3';
import { useSiteI18n } from '@/i18n/site';
import { footerColumns } from '@/navigation/site';
import LocaleSwitch from './LocaleSwitch.vue';
import SiteLogo from './SiteLogo.vue';

// Site footer (Figma 12:50): brand + three link columns, then the signature row.
const { t } = useSiteI18n();
</script>

<template>
    <footer class="bg-site-night text-white">
        <div class="site-container pt-[26px] pb-[26px]">
            <div
                class="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 md:flex md:justify-between md:gap-y-0"
            >
                <div class="col-span-2 flex flex-col gap-1 sm:col-span-3">
                    <SiteLogo tone="dark" :mark="false" />
                    <p
                        class="text-[17px] leading-[1.32] font-medium text-site-night-fg"
                    >
                        {{ t('site.brand.tagline') }}
                    </p>
                </div>

                <div
                    v-for="column in footerColumns"
                    :key="column.title"
                    class="flex flex-col items-start gap-[5px]"
                >
                    <h2 class="text-lg leading-[1.32] font-bold">
                        {{ t(column.title) }}
                    </h2>
                    <Link
                        v-for="link in column.links"
                        :key="link.label"
                        :href="link.href"
                        class="text-base leading-[1.32] font-medium text-site-night-fg hover:text-white"
                    >
                        {{ t(link.label) }}
                    </Link>
                </div>
            </div>

            <hr class="my-[13px] border-site-night-line max-md:mt-6" />

            <div
                class="flex items-center justify-between gap-4 text-[13px] leading-[1.32] font-bold text-site-night-fg"
            >
                <span>{{ t('site.brand.copyright') }}</span>
                <LocaleSwitch tone="dark" class="h-auto py-1 sm:hidden" />
                <span dir="ltr">{{ t('site.brand.latin') }}</span>
            </div>
        </div>
    </footer>
</template>
