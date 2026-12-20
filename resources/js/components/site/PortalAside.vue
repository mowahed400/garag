<script setup lang="ts">
import { Link } from '@inertiajs/vue3';
import type { InertiaLinkProps } from '@inertiajs/vue3';
import { useI18n } from '@/i18n';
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

const { t } = useI18n();

const chip =
    'inline-flex h-[33px] items-center rounded-full border border-site-line bg-white px-[11px] text-base font-bold text-site-ink transition-colors hover:border-site-green-line hover:bg-site-green-tint';
</script>

<template>
    <SiteCard
        tone="green"
        as="aside"
        class="flex flex-col items-start gap-3 p-[23px]"
    >
        <SitePill tone="green" class="h-[33px] text-base">
            {{ t('site.crumb.garagePortal') }}
        </SitePill>
        <h2 class="text-[29px] leading-[1.32] font-extrabold text-site-ink">
            {{ title }}
        </h2>
        <p class="text-[17px] leading-[1.4] font-medium text-site-muted">
            {{ body }}
        </p>
        <hr class="my-1 w-full border-site-green-line" />
        <Link :href="switchHref" :class="chip">{{ switchLabel }}</Link>
        <Link :href="why()" :class="chip">{{ t('site.learnGarajy') }}</Link>
    </SiteCard>
</template>
