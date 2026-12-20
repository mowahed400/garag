<script setup lang="ts">
import { useI18n } from '@/i18n';
import SiteIcon from './SiteIcon.vue';

// Language switch (not in the design; same session-stored locale as the admin).
withDefaults(defineProps<{ tone?: 'light' | 'dark' }>(), { tone: 'light' });

const { t, locale, setLocale } = useI18n();
</script>

<template>
    <button
        type="button"
        class="inline-flex h-[43px] items-center gap-1.5 rounded-control px-3 text-[15px] font-bold transition-colors"
        :class="
            tone === 'light'
                ? 'text-site-muted hover:bg-site-surface hover:text-site-ink'
                : 'text-site-night-fg hover:bg-white/10 hover:text-white'
        "
        :lang="locale === 'ar' ? 'en' : 'ar'"
        @click="setLocale(locale === 'ar' ? 'en' : 'ar')"
    >
        <SiteIcon name="globe" :size="17" />
        {{ t('locale.switch') }}
    </button>
</template>
