<script setup lang="ts">
/**
 * The rounded card used across the website (19px radius, 1px border).
 * white: lists/forms · surface: soon services · green: highlighted ·
 * night: dark info panel · sky: Garajy app card.
 */
withDefaults(
    defineProps<{
        tone?: 'white' | 'surface' | 'green' | 'night' | 'sky';
        as?: string;
    }>(),
    { tone: 'white', as: 'div' },
);
</script>

<template>
    <component
        :is="as"
        class="rounded-site-card border"
        :class="
            {
                white: 'border-site-line bg-white',
                surface: 'border-site-line bg-site-surface',
                green: 'border-site-green-line bg-site-green-tint',
                night: 'border-site-night-line bg-site-night text-white',
                sky: 'border-[#d3e5f5] bg-site-sky',
            }[tone]
        "
    >
        <slot />
    </component>
</template>
