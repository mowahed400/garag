<script setup lang="ts">
import { Link } from '@inertiajs/vue3';
import type { InertiaLinkProps } from '@inertiajs/vue3';
import { useSiteI18n } from '@/i18n/site';
import { why } from '@/routes/site';
import SiteCard from './SiteCard.vue';
import SitePill from './SitePill.vue';

/**
 * Garage portal guidance (14:84 / 14:140): side card of the register and
 * login pages with a switch link and "Get to know Garajy".
 */
defineProps<{
    title: string;
    body: string;
    switchLabel: string;
    switchHref: NonNullable<InertiaLinkProps['href']>;
}>();

const { t } = useSiteI18n();

const chip =
    'inline-flex h-[33px] items-center rounded-chip bg-[#24435a] px-[11px] text-[15px] font-bold text-white transition-colors hover:bg-[#2d5270]';
</script>

<template>
    <SiteCard
        tone="night"
        as="aside"
        class="flex flex-col items-start gap-3 rounded-[17px] border-0 p-[23px]"
    >
        <SitePill
            tone="night"
            size="md"
            class="h-[33px] rounded-chip px-[11px] text-[15px] text-site-mint"
        >
            {{ t('site.crumb.garagePortal') }}
        </SitePill>
        <h2 class="text-[28px] leading-[1.35] font-extrabold text-white">
            {{ title }}
        </h2>
        <p class="text-[17px] leading-[1.35] font-medium text-[#d2e1e9]">
            {{ body }}
        </p>
        <hr class="my-1 w-full border-[#274357]" />
        <Link :href="switchHref" :class="chip">{{ switchLabel }}</Link>
        <Link :href="why()" :class="chip">{{ t('site.learnGarajy') }}</Link>
    </SiteCard>
</template>
