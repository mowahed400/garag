<script setup lang="ts">
import { Link } from '@inertiajs/vue3';
import { useSiteI18n } from '@/i18n/site';
import { home } from '@/routes';

// Mawqif brand (Figma 12:75): "P" mark + wordmark.
withDefaults(defineProps<{ tone?: 'light' | 'dark'; mark?: boolean }>(), {
    tone: 'light',
    mark: true,
});

const { t } = useSiteI18n();
</script>

<template>
    <Link
        :href="home()"
        class="inline-flex shrink-0 items-center gap-2.5"
        :aria-label="t('site.brand')"
    >
        <span
            v-if="mark"
            class="grid h-[43px] w-10 place-items-center rounded-[12px] text-[25px] leading-none font-extrabold"
            :class="
                tone === 'light'
                    ? 'bg-site-ink text-white'
                    : 'bg-white text-site-night'
            "
            aria-hidden="true"
        >
            P
        </span>
        <span
            class="text-[30px] leading-[1.32] font-extrabold"
            :class="tone === 'light' ? 'text-site-ink' : 'text-white'"
        >
            {{ t('site.brand') }}
        </span>
    </Link>
</template>
