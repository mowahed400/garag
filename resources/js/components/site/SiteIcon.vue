<script setup lang="ts">
import { Globe, Menu } from '@lucide/vue';
import type { Component } from 'vue';
import { computed } from 'vue';

export type SiteIconName =
    | 'car'
    | 'bolt'
    | 'fuel'
    | 'pin'
    | 'arrow'
    | 'download'
    | 'plus'
    | 'receipt'
    | 'qr'
    | 'lock'
    | 'sign'
    | 'store'
    | 'chart'
    | 'clock'
    | 'close'
    | 'chat'
    | 'send'
    | 'menu'
    | 'globe';

/**
 * Icons of the Mawqif website, exported from Figma (resources/js/assets/icons/site,
 * stroke → currentColor). menu / globe are not in the design and use lucide.
 */
const figmaIcons = import.meta.glob<string>('../../assets/icons/site/*.svg', {
    query: '?raw',
    import: 'default',
    eager: true,
});

const lucide: Partial<Record<SiteIconName, Component>> = {
    menu: Menu,
    globe: Globe,
};

const props = withDefaults(
    defineProps<{ name: SiteIconName; size?: number }>(),
    { size: 22 },
);

const svg = computed(() => {
    const raw = Object.entries(figmaIcons).find(([path]) =>
        path.endsWith(`/${props.name}.svg`),
    )?.[1];

    return raw
        ?.replaceAll(/#087A4C/gi, 'currentColor')
        .replace(/width="\d+" height="\d+"/, 'width="100%" height="100%"');
});

// Direction-aware: the design's arrow points left (forward in Arabic).
const mirrored = computed(() => props.name === 'arrow');
</script>

<template>
    <span
        class="inline-flex shrink-0"
        :class="mirrored && 'ltr:-scale-x-100'"
        :style="{ width: `${size}px`, height: `${size}px` }"
        aria-hidden="true"
    >
        <span v-if="svg" class="contents" v-html="svg" />
        <component
            :is="lucide[name]"
            v-else
            :size="size"
            :stroke-width="1.75"
        />
    </span>
</template>
