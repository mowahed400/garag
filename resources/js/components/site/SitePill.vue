<script setup lang="ts">
import SiteIcon from './SiteIcon.vue';
import type { SiteIconName } from './SiteIcon.vue';

/**
 * Small rounded labels: قريباً، الخدمة الأساسية، عرض توضيحي، BG-014…
 * sm = 28px (14px text), md = 36px (16px text).
 */
withDefaults(
    defineProps<{
        tone?: 'green' | 'white' | 'muted' | 'outline' | 'night' | 'mint';
        size?: 'sm' | 'md';
        icon?: SiteIconName;
    }>(),
    { tone: 'muted', size: 'sm' },
);
</script>

<template>
    <span
        class="inline-flex shrink-0 items-center gap-1.5 rounded-full leading-[1.32] font-bold whitespace-nowrap"
        :class="[
            size === 'sm' ? 'h-7 px-3 text-sm' : 'h-9 px-3 text-base',
            {
                green: 'bg-site-green-soft text-site-green',
                white: 'bg-white text-site-muted',
                muted: 'bg-site-surface text-site-muted',
                outline: 'border border-site-line bg-white text-site-muted',
                night: 'bg-site-night-line text-site-night-fg',
                mint: 'bg-site-mint/90 text-site-night',
            }[tone],
        ]"
    >
        <SiteIcon v-if="icon" :name="icon" :size="size === 'sm' ? 14 : 17" />
        <slot />
    </span>
</template>
