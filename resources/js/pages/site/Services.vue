<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import PageIntro from '@/components/site/PageIntro.vue';
import ServiceCard from '@/components/site/ServiceCard.vue';
import SiteButton from '@/components/site/SiteButton.vue';
import SiteCard from '@/components/site/SiteCard.vue';
import { useSiteI18n } from '@/i18n/site';
import { index as explore } from '@/routes/site/explore';
import type { SiteService } from '@/types/site';

// Mawqif | Services (13:128)
defineProps<{ services: SiteService[] }>();

const { t } = useSiteI18n();
</script>

<template>
    <Head :title="t('site.servicesPage.title')" />

    <PageIntro
        :title="t('site.servicesPage.title')"
        :subtitle="t('site.servicesPage.subtitle')"
        :trail="[{ label: t('site.nav.services') }]"
    />

    <div class="site-container flex flex-col gap-4 pt-[31px] pb-8">
        <div class="grid gap-4 md:grid-cols-3">
            <ServiceCard
                v-for="service in services"
                :key="service.id"
                :service="service"
                detail
            >
                <SiteButton
                    v-if="service.available"
                    :href="explore()"
                    variant="primary"
                    size="sm"
                    icon="arrow"
                >
                    {{ t('site.servicesPage.exploreGarages') }}
                </SiteButton>
                <p v-else class="text-[15px] font-medium text-site-muted">
                    {{ t('site.servicesPage.notListed') }}
                </p>
            </ServiceCard>
        </div>

        <!-- How the website differs from the app -->
        <SiteCard class="flex flex-col gap-2.5 rounded-[17px] p-[21px]">
            <h2 class="text-[25px] leading-[1.32] font-bold text-site-ink">
                {{ t('site.servicesPage.diffTitle') }}
            </h2>
            <p class="text-[17px] leading-[1.32] font-medium text-site-muted">
                {{ t('site.servicesPage.diffBody') }}
            </p>
        </SiteCard>
    </div>
</template>
