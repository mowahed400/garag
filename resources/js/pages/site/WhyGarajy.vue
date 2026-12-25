<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import FeatureCard from '@/components/site/FeatureCard.vue';
import PageIntro from '@/components/site/PageIntro.vue';
import SiteButton from '@/components/site/SiteButton.vue';
import SiteCard from '@/components/site/SiteCard.vue';
import { useSiteI18n } from '@/i18n/site';
import { garageLogin, garageRegister } from '@/navigation/site';
import type { SiteFeature } from '@/types/site';

// Mawqif | Why Garajy? (13:170)
defineProps<{ features: SiteFeature[] }>();

const { t } = useSiteI18n();
</script>

<template>
    <Head :title="t('site.why.title')" />

    <PageIntro
        :title="t('site.why.title')"
        :subtitle="t('site.why.subtitle')"
        :trail="[{ label: t('site.nav.why') }]"
    />

    <div class="site-container flex flex-col gap-4 pt-[31px] pb-8">
        <div class="grid gap-4 md:grid-cols-3">
            <FeatureCard
                v-for="feature in features"
                :key="feature.id"
                :feature="feature"
                layout="stack"
            />
        </div>

        <!-- Get started with Garajy -->
        <SiteCard
            tone="green"
            class="flex flex-col gap-4 rounded-[17px] border-site-line bg-site-green-soft p-[21px] md:flex-row md:items-center md:justify-between"
        >
            <div>
                <h2 class="text-[26px] leading-[1.32] font-bold text-site-ink">
                    {{ t('site.why.ctaTitle') }}
                </h2>
                <p
                    class="mt-1 text-[17px] leading-[1.32] font-medium text-site-muted"
                >
                    {{ t('site.why.ctaBody') }}
                </p>
            </div>
            <div class="flex flex-wrap gap-[7px]">
                <SiteButton :href="garageRegister()" size="sm" icon="arrow">
                    {{ t('site.nav.register') }}
                </SiteButton>
                <SiteButton :href="garageLogin()" variant="white" size="sm">
                    {{ t('site.dashboardLogin') }}
                </SiteButton>
            </div>
        </SiteCard>
    </div>
</template>
