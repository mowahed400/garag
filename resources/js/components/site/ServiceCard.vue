<script setup lang="ts">
import { useI18n } from '@/i18n';
import type { Service } from '@/mocks/site';
import IconTile from './IconTile.vue';
import SiteCard from './SiteCard.vue';
import SitePill from './SitePill.vue';

/**
 * A service card: home "بطاقات الخدمات" (12:141) and, with `detail`, the
 * services page cards (13:364) which add a footer slot.
 */
const props = defineProps<{ service: Service; detail?: boolean }>();

const { t, tl } = useI18n();
</script>

<template>
    <SiteCard
        :tone="props.service.available ? 'green' : 'surface'"
        class="flex flex-col gap-4"
        :class="detail ? 'p-[21px]' : 'p-[23px]'"
    >
        <div class="flex items-center justify-between">
            <IconTile
                :name="service.icon"
                :tone="service.available ? 'green' : 'white'"
                :size="detail ? 'lg' : 'md'"
            />
            <SitePill
                :tone="service.available ? 'green' : 'white'"
                :size="detail ? 'md' : 'sm'"
            >
                {{ service.available ? t('site.coreService') : t('site.soon') }}
            </SitePill>
        </div>
        <div class="flex flex-col gap-1">
            <h3
                class="leading-[1.32] font-bold text-site-ink"
                :class="
                    detail ? 'text-[26px]' : 'text-[22px] md:text-site-card'
                "
            >
                {{ tl(service.title) }}
            </h3>
            <p
                class="leading-[1.32] font-medium text-site-muted"
                :class="detail ? 'text-lg' : 'text-[17px]'"
            >
                {{ tl(detail ? service.detail : service.summary) }}
            </p>
        </div>
        <div v-if="$slots.default" class="mt-auto">
            <slot />
        </div>
    </SiteCard>
</template>
