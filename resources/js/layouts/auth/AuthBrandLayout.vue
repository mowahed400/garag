<script setup lang="ts">
import BrandMark from '@/components/admin/BrandMark.vue';
import { useI18n } from '@/i18n';
import type { TranslationKey } from '@/i18n';

defineProps<{
    title?: string;
    description?: string;
    footnote?: string;
}>();

const { t, locale, setLocale } = useI18n();

const products: { name: TranslationKey; desc: TranslationKey }[] = [
    { name: 'auth.brand.mawqif', desc: 'auth.brand.mawqifDesc' },
    { name: 'auth.brand.garajy', desc: 'auth.brand.garajyDesc' },
    { name: 'auth.brand.website', desc: 'auth.brand.websiteDesc' },
];
</script>

<template>
    <!--
        Figma 23:662 / 23:693 / 23:730: navy brand panel (590px) + white form
        panel. The brand panel comes first in reading order, so it is on the
        right in Arabic and on the left in English.
    -->
    <div class="flex min-h-svh bg-white text-ink">
        <!-- لوحة الهوية -->
        <aside
            class="hidden w-[590px] shrink-0 flex-col justify-center gap-4 bg-navy p-[60px] lg:flex"
        >
            <span
                class="self-start rounded-chip bg-navy-fg p-2 text-small font-bold whitespace-pre text-navy"
                dir="ltr"
            >
                {{ t('auth.brand.scope') }}
            </span>
            <p class="text-hero font-extrabold text-white">
                {{ t('auth.brand.heroLine1') }}<br />
                {{ t('auth.brand.heroLine2') }}
            </p>
            <p class="text-lead-lg font-medium text-navy-fg">
                {{ t('auth.brand.lead') }}
            </p>
            <div
                v-for="product in products"
                :key="product.name"
                class="flex items-start gap-2.5 rounded-cta bg-navy-raised p-3"
            >
                <span class="min-w-0 flex-1 text-body font-bold text-white">
                    {{ t(product.name) }}
                </span>
                <span
                    class="min-w-0 flex-1 text-end text-field-label font-medium text-navy-fg"
                >
                    {{ t(product.desc) }}
                </span>
            </div>
        </aside>

        <!-- خطوة الدخول -->
        <main
            class="relative flex min-w-0 flex-1 flex-col justify-center gap-4 p-8 lg:p-[84px]"
        >
            <!-- Language switch (not in the design) -->
            <button
                type="button"
                class="absolute end-6 top-6 rounded-chip bg-canvas px-3 py-2.5 text-label font-bold text-ink-muted hover:text-ink"
                :lang="locale === 'ar' ? 'en' : 'ar'"
                @click="setLocale(locale === 'ar' ? 'en' : 'ar')"
            >
                {{ t('locale.switch') }}
            </button>

            <BrandMark class="self-start" />
            <h1 v-if="title" class="text-headline font-extrabold text-ink">
                {{ title }}
            </h1>
            <p v-if="description" class="text-lead font-medium text-ink-muted">
                {{ description }}
            </p>
            <slot />
            <p v-if="footnote" class="text-label font-medium text-ink-muted">
                {{ footnote }}
            </p>
        </main>
    </div>
</template>
