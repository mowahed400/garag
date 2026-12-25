<script setup lang="ts">
import { computed } from 'vue';

/**
 * Icons exported from the Figma "SUP/Icon" set (resources/js/assets/icons).
 * `globe` is not in that set; it is drawn in the same style.
 * The files keep the design's stroke colour (#14211D, the `ink` variable);
 * it is swapped for currentColor here so the icon follows `text-*` classes.
 */
const icons = import.meta.glob<string>('../../assets/icons/*.svg', {
    query: '?raw',
    import: 'default',
    eager: true,
});

export type IconName =
    | 'bell'
    | 'card'
    | 'clock'
    | 'filter'
    | 'fuel-pump'
    | 'globe'
    | 'home'
    | 'message'
    | 'parking'
    | 'pin'
    | 'search'
    | 'shield'
    | 'ticket'
    | 'user'
    | 'wallet'
    | 'warning';

const props = defineProps<{ name: IconName }>();

const svg = computed(() => {
    const raw = Object.entries(icons).find(([path]) =>
        path.endsWith(`/${props.name}.svg`),
    )?.[1];

    return (raw ?? '').replaceAll(/#14211D/gi, 'currentColor');
});
</script>

<template>
    <span
        class="inline-flex size-6 shrink-0 text-icon [&>svg]:size-6"
        aria-hidden="true"
        v-html="svg"
    />
</template>
