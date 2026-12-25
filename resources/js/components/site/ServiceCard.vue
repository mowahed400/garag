<script setup lang="ts">
import { useSiteI18n } from '@/i18n/site';
import type { SiteService } from '@/types/site';
import IconTile from './IconTile.vue';
import SiteCard from './SiteCard.vue';
import SitePill from './SitePill.vue';

/**
 * A service card: home "service cards" (12:141) and, with `detail`, the
 * services page cards (13:364) which add a footer slot.
 */
const props = defineProps<{ service: SiteService; detail?: boolean }>();

const { t } = useSiteI18n();
</script>

<template>
    <SiteCard
        :tone="detail ? 'white' : props.service.available ? 'green' : 'surface'"
        class="flex flex-col gap-4"
        :class="detail ? 'rounded-[17px] p-[21px]' : 'p-[23px]'"
    >
        <div class="flex items-center justify-between">
            <IconTile
                :name="service.icon"
                :tone="service.available || detail ? 'green' : 'white'"
                :size="detail ? 'lg' : 'md'"
            />
            <SitePill
                :tone="service.available ? 'green' : detail ? 'muted' : 'white'"
                :size="detail ? 'md' : 'sm'"
            >
                {{ service.available ? t('site.coreService') : t('site.soon') }}
            </SitePill>
        </div>
        <div class="flex flex-col gap-1">
            <h3
                class="leading-[1.32] font-bold text-site-ink"
                :class="
                    detail ? 'text-[25px]' : 'text-[22px] md:text-site-card'
                "
            >
                {{ service.title }}
            </h3>
            <p
                class="leading-[1.32] font-medium text-site-muted"
                :class="detail ? 'text-lg' : 'text-[17px]'"
            >
                {{ detail ? service.detail : service.summary }}
            </p>
        </div>
        <div v-if="$slots.default">
            <slot />
        </div>
    </SiteCard>
</template>
