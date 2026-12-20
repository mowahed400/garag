<script setup lang="ts">
import { Link } from '@inertiajs/vue3';
import type { InertiaLinkProps } from '@inertiajs/vue3';
import { computed } from 'vue';
import { cn } from '@/lib/utils';
import SiteIcon from './SiteIcon.vue';
import type { SiteIconName } from './SiteIcon.vue';

/**
 * Buttons and button-links of the Mawqif website.
 * - primary: green (Register your garage)        - outline: white with border (Garage login)
 * - mint: bright green on the dark hero - ghost: outline on dark surfaces
 * - soft: pale-green pill-like action (Explore Baghdad)
 * Sizes: md = 43px nav/form buttons, lg = 48px hero, sm = 36px chips.
 */
const props = withDefaults(
    defineProps<{
        variant?: 'primary' | 'outline' | 'mint' | 'ghost' | 'soft';
        size?: 'sm' | 'md' | 'lg';
        href?: InertiaLinkProps['href'];
        type?: 'button' | 'submit';
        icon?: SiteIconName;
        /** Shown in the design but with nothing behind it. */
        inactive?: boolean;
        block?: boolean;
        class?: string;
    }>(),
    { variant: 'primary', size: 'md', type: 'button' },
);

const classes = computed(() =>
    cn(
        'inline-flex shrink-0 items-center justify-center gap-2 font-bold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-site-green',
        {
            sm: 'h-9 rounded-full px-3 text-base',
            md: 'h-[43px] rounded-control px-[15px] text-base',
            lg: 'h-12 rounded-[11px] px-[18px] text-[17px]',
        }[props.size],
        {
            primary: 'bg-site-green text-white hover:bg-site-green/90',
            outline:
                'border border-site-line bg-white text-site-ink hover:bg-site-surface',
            mint: 'bg-site-mint text-site-night hover:bg-site-mint/85',
            ghost: 'border border-white/25 text-white hover:bg-white/10',
            soft: 'bg-site-green-soft text-site-green hover:bg-site-green-line/60',
        }[props.variant],
        props.block && 'w-full',
        props.inactive && 'cursor-not-allowed',
        props.class,
    ),
);

const iconSize = computed(() => (props.size === 'md' ? 16 : 17));
</script>

<template>
    <Link v-if="href && !inactive" :href="href" :class="classes">
        <slot />
        <SiteIcon v-if="icon" :name="icon" :size="iconSize" />
    </Link>
    <button
        v-else
        :type="type"
        :class="classes"
        :aria-disabled="inactive || undefined"
        @click="inactive && $event.preventDefault()"
    >
        <slot />
        <SiteIcon v-if="icon" :name="icon" :size="iconSize" />
    </button>
</template>
