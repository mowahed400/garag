<script setup lang="ts">
import { cn } from '@/lib/utils';

/**
 * The rounded card used across the website (19px radius, 1px border).
 * white: lists/forms · surface: soon services · green: highlighted ·
 * mint: Mawqif app card · night: dark info panel · sky: Garajy app card.
 */
const props = withDefaults(
    defineProps<{
        tone?: 'white' | 'surface' | 'green' | 'mint' | 'night' | 'sky';
        as?: string;
        class?: string;
    }>(),
    { tone: 'white', as: 'div' },
);
</script>

<template>
    <component
        :is="as"
        :class="
            cn(
                'rounded-site-card border',
                {
                    white: 'border-site-line bg-white',
                    surface: 'border-site-line bg-site-surface',
                    green: 'border-site-green-line bg-site-green-tint',
                    night: 'border-site-night-line bg-site-night text-white',
                    mint: 'border-[#c9e6d1] bg-[#e6f6eb]',
                    sky: 'border-[#cedfef] bg-site-sky',
                }[tone],
                props.class,
            )
        "
    >
        <slot />
    </component>
</template>
