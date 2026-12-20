<script setup lang="ts">
import {
    ArrowLeft,
    ChartColumn,
    Clock,
    Download,
    Globe,
    Lock,
    LogIn,
    Menu,
    MapPin,
    MessageCircle,
    Plus,
    QrCode,
    Receipt,
    SendHorizontal,
    Smartphone,
    X,
} from '@lucide/vue';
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
 * Icons of the مَوقِف website. car / bolt / fuel are the Figma exports
 * (resources/js/assets/icons/site, stroke → currentColor). The other glyphs
 * could not be exported (Figma MCP plan limit) and use the closest lucide
 * icon at the same stroke weight; see docs/website-checklist.md.
 */
const figmaIcons = import.meta.glob<string>('../../assets/icons/site/*.svg', {
    query: '?raw',
    import: 'default',
    eager: true,
});

const lucide: Partial<Record<SiteIconName, Component>> = {
    pin: MapPin,
    arrow: ArrowLeft,
    download: Download,
    plus: Plus,
    receipt: Receipt,
    qr: QrCode,
    lock: Lock,
    sign: LogIn,
    store: Smartphone,
    chart: ChartColumn,
    clock: Clock,
    close: X,
    chat: MessageCircle,
    send: SendHorizontal,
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

// Direction-aware: the design's arrows point left (forward in Arabic).
const mirrored = computed(() => ['arrow', 'send'].includes(props.name));
</script>

<template>
    <span
        class="inline-flex shrink-0"
        :class="
            mirrored &&
            (name === 'arrow' ? 'ltr:-scale-x-100' : 'rtl:-scale-x-100')
        "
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
