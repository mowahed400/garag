<script setup lang="ts">
import { computed } from 'vue';
import { useSiteI18n } from '@/i18n/site';
import type { SiteApp } from '@/types/site';
import SiteCard from './SiteCard.vue';
import SiteIcon from './SiteIcon.vue';

/**
 * App card of "User and garage apps" (12:303): details + store buttons
 * beside a small phone preview (app preview …, 12:334 / 12:367).
 * A store button stays inactive until its link is set in the dashboard.
 */
const props = defineProps<{ app: SiteApp }>();

const { t } = useSiteI18n();

const stores = computed(
    () =>
        [
            { label: 'site.appStore', url: props.app.appStoreUrl },
            { label: 'site.googlePlay', url: props.app.googlePlayUrl },
        ] as const,
);
</script>

<template>
    <SiteCard
        :tone="app.tone === 'green' ? 'mint' : 'sky'"
        class="flex flex-col-reverse items-stretch gap-5 p-[19px] sm:flex-row sm:items-center"
    >
        <div class="flex flex-1 flex-col items-start gap-2 sm:pe-2">
            <p class="text-[15px] leading-[1.32] font-bold text-site-green">
                {{ app.audience }}
            </p>
            <h3 class="text-[35px] leading-[1.32] font-extrabold text-site-ink">
                {{ app.name }}
            </h3>
            <p class="text-[17px] leading-[1.32] font-medium text-site-muted">
                {{ app.body }}
            </p>
            <div class="mt-2 flex flex-wrap gap-1.5">
                <component
                    :is="store.url ? 'a' : 'button'"
                    v-for="store in stores"
                    :key="store.label"
                    v-bind="
                        store.url
                            ? {
                                  href: store.url,
                                  target: '_blank',
                                  rel: 'noopener',
                              }
                            : {
                                  type: 'button',
                                  title: t('site.storeSoon'),
                                  'aria-disabled': true,
                              }
                    "
                    class="inline-flex h-[45px] items-center gap-2 rounded-[11px] border bg-white px-[15px] text-base font-bold text-site-ink"
                    :class="[
                        app.tone === 'green'
                            ? 'border-[#c9e6d1]'
                            : 'border-[#cedfef]',
                        store.url
                            ? 'transition-colors hover:bg-site-surface'
                            : 'cursor-not-allowed',
                    ]"
                >
                    <SiteIcon name="store" :size="16" />
                    <span dir="ltr">{{ t(store.label) }}</span>
                </component>
            </div>
            <p
                v-if="!stores.some((store) => store.url)"
                class="text-sm leading-[1.32] font-medium text-site-muted"
            >
                {{ t('site.storeSoon') }}
            </p>
        </div>

        <!-- phone preview -->
        <div
            class="mx-auto w-[132px] shrink-0 rounded-[18px] bg-site-night p-1.5"
            aria-hidden="true"
        >
            <div
                class="flex h-[226px] flex-col gap-1.5 rounded-xl px-2 pt-2.5 pb-2"
                :class="app.tone === 'green' ? 'bg-[#f6faf6]' : 'bg-[#eef6fa]'"
            >
                <div
                    class="flex h-[41px] flex-col justify-center rounded-[6px] px-2 text-start"
                    :class="
                        app.tone === 'green'
                            ? 'bg-[#def1e4] text-site-ink'
                            : 'bg-site-ink text-white'
                    "
                >
                    <p class="text-sm leading-[1.2] font-extrabold">
                        {{ app.preview.title }}
                    </p>
                    <p class="text-[8px] leading-[1.25] font-medium opacity-75">
                        {{ app.preview.subtitle }}
                    </p>
                </div>
                <p
                    class="text-[11px] leading-[1.2] font-extrabold text-site-ink"
                >
                    {{ app.preview.heading }}
                </p>
                <div
                    v-for="(row, i) in app.preview.rows"
                    :key="i"
                    class="flex h-[33px] flex-col justify-center rounded-[5px] bg-white px-1.5"
                >
                    <p class="truncate text-[9px] font-bold text-site-ink">
                        {{ row.title }}
                    </p>
                    <p class="truncate text-[8px] font-medium text-site-muted">
                        {{ row.subtitle }}
                    </p>
                </div>
                <p
                    class="mt-auto rounded-[5px] bg-site-green py-1 text-center text-[9px] font-bold text-white"
                >
                    {{ app.preview.action }}
                </p>
            </div>
        </div>
    </SiteCard>
</template>
