<script setup lang="ts">
import SiteIcon from './SiteIcon.vue';
import type { SiteIconName } from './SiteIcon.vue';

/** Rounded square holding a green glyph (service/feature cards). */
withDefaults(
    defineProps<{
        name: SiteIconName;
        tone?: 'green' | 'white' | 'night';
        size?: 'sm' | 'md' | 'lg';
    }>(),
    { tone: 'green', size: 'md' },
);
</script>

<template>
    <span
        class="grid shrink-0 place-items-center"
        :class="[
            {
                sm: 'size-10 rounded-[11px]',
                md: 'size-[46px] rounded-site-tile',
                lg: 'size-12 rounded-site-tile',
            }[size],
            {
                green: 'bg-site-green-soft text-site-green',
                white: 'bg-white text-site-green',
                night: 'bg-site-night-line text-site-mint',
            }[tone],
        ]"
        aria-hidden="true"
    >
        <SiteIcon :name="name" :size="{ sm: 20, md: 22, lg: 24 }[size]" />
    </span>
</template>
