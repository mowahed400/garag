<script setup lang="ts">
import { cn } from '@/lib/utils';
import SiteIcon from './SiteIcon.vue';
import type { SiteIconName } from './SiteIcon.vue';

/**
 * Small rounded labels: Coming soon, Core service, Demo, BG-014…
 * sm = 28px (14px text, full radius), md = 36px (16px text, 10px radius).
 */
const props = withDefaults(
    defineProps<{
        tone?: 'green' | 'white' | 'muted' | 'outline' | 'night' | 'mint';
        size?: 'sm' | 'md';
        icon?: SiteIconName;
        class?: string;
    }>(),
    { tone: 'muted', size: 'sm' },
);
</script>

<template>
    <span
        :class="
            cn(
                'inline-flex shrink-0 items-center gap-1.5 leading-[1.32] font-bold whitespace-nowrap',
                size === 'sm'
                    ? 'h-7 rounded-full px-3 text-sm'
                    : 'h-9 rounded-[10px] px-3 text-base',
                {
                    green: 'bg-site-green-soft text-site-green',
                    white: 'bg-white text-site-muted',
                    muted: 'bg-site-surface text-site-muted',
                    outline: 'border border-site-line bg-white text-site-muted',
                    night: 'bg-site-night-line text-[#e0ecf3]',
                    mint: 'bg-[#b8f3c5] text-site-ink',
                }[tone],
                props.class,
            )
        "
    >
        <SiteIcon v-if="icon" :name="icon" :size="size === 'sm' ? 14 : 17" />
        <slot />
    </span>
</template>
