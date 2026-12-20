<script setup lang="ts">
import { useI18n } from '@/i18n';
import type { App } from '@/mocks/site';
import SiteCard from './SiteCard.vue';
import SiteIcon from './SiteIcon.vue';

/**
 * App card of "تطبيقات المستخدم والكراج" (12:303): details + store buttons
 * beside a small phone preview (معاينة تطبيق …, 12:334 / 12:367).
 * Store links are not available yet, so the buttons are inactive.
 */
defineProps<{ app: App }>();

const { t, tl } = useI18n();
</script>

<template>
    <SiteCard
        :tone="app.tone === 'green' ? 'green' : 'sky'"
        class="flex flex-col-reverse items-stretch gap-5 p-[19px] sm:flex-row sm:items-center"
    >
        <div class="flex flex-1 flex-col items-start gap-2 sm:pe-2">
            <p class="text-[15px] leading-[1.32] font-bold text-site-green">
                {{ tl(app.audience) }}
            </p>
            <h3 class="text-[34px] leading-[1.32] font-extrabold text-site-ink">
                {{ tl(app.name) }}
            </h3>
            <p class="text-[17px] leading-[1.32] font-medium text-site-muted">
                {{ tl(app.body) }}
            </p>
            <div class="mt-2 flex flex-wrap gap-1.5">
                <button
                    v-for="store in [
                        'site.appStore',
                        'site.googlePlay',
                    ] as const"
                    :key="store"
                    type="button"
                    class="inline-flex h-[45px] cursor-not-allowed items-center gap-2 rounded-[10px] border border-site-line bg-white px-[15px] text-base font-bold text-site-ink"
                    aria-disabled="true"
                    :title="t('site.storeSoon')"
                >
                    <SiteIcon name="store" :size="16" />
                    <span dir="ltr">{{ t(store) }}</span>
                </button>
            </div>
            <p class="text-[13px] leading-[1.32] font-medium text-site-muted">
                {{ t('site.storeSoon') }}
            </p>
        </div>

        <!-- phone preview -->
        <div
            class="mx-auto w-[132px] shrink-0 rounded-[22px] bg-site-ink p-1.5 shadow-lg"
            aria-hidden="true"
        >
            <div
                class="flex h-[226px] flex-col gap-1.5 rounded-[17px] px-2 pt-2.5 pb-2"
                :class="
                    app.tone === 'green' ? 'bg-site-green-tint' : 'bg-white'
                "
            >
                <div
                    class="flex h-[41px] flex-col justify-center rounded-[9px] px-2 text-start"
                    :class="
                        app.tone === 'green'
                            ? 'bg-site-green-band text-site-ink'
                            : 'bg-site-ink text-white'
                    "
                >
                    <p class="text-[13px] leading-[1.32] font-extrabold">
                        {{ tl(app.preview.title) }}
                    </p>
                    <p class="text-[8px] leading-[1.25] font-medium opacity-75">
                        {{ tl(app.preview.subtitle) }}
                    </p>
                </div>
                <p class="text-[10px] font-bold text-site-ink">
                    {{ tl(app.preview.heading) }}
                </p>
                <div
                    v-for="(row, i) in app.preview.rows"
                    :key="i"
                    class="flex h-[33px] flex-col justify-center rounded-[7px] bg-white px-2 shadow-sm"
                >
                    <p class="truncate text-[9px] font-bold text-site-ink">
                        {{ tl(row.title) }}
                    </p>
                    <p class="truncate text-[8px] font-medium text-site-muted">
                        {{ tl(row.subtitle) }}
                    </p>
                </div>
                <p
                    class="mt-auto rounded-[6px] bg-site-green py-1 text-center text-[9px] font-bold text-white"
                >
                    {{ tl(app.preview.action) }}
                </p>
            </div>
        </div>
    </SiteCard>
</template>
