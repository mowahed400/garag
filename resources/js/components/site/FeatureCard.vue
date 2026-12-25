<script setup lang="ts">
import type { SiteFeature } from '@/types/site';
import IconTile from './IconTile.vue';
import SiteCard from './SiteCard.vue';

/**
 * Feature card. `row` = icon beside the text (trust points, 12:240);
 * `stack` = icon above the text (Garajy app features, 13:404).
 */
withDefaults(
    defineProps<{ feature: SiteFeature; layout?: 'row' | 'stack' }>(),
    {
        layout: 'row',
    },
);
</script>

<template>
    <SiteCard
        class="flex gap-3"
        :class="
            layout === 'row'
                ? 'items-start rounded-2xl p-[19px]'
                : 'flex-col gap-2.5 rounded-[17px] p-[21px]'
        "
    >
        <IconTile :name="feature.icon" :size="layout === 'row' ? 'sm' : 'lg'" />
        <div class="flex flex-col gap-1">
            <h3
                class="leading-[1.32] font-bold text-site-ink"
                :class="layout === 'row' ? 'text-[22px]' : 'text-[25px]'"
            >
                {{ feature.title }}
            </h3>
            <p
                class="leading-[1.32] font-medium text-site-muted"
                :class="layout === 'row' ? 'text-base' : 'text-lg'"
            >
                {{ feature.body }}
            </p>
        </div>
    </SiteCard>
</template>
