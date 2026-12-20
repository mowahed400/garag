<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import FeatureCard from '@/components/site/FeatureCard.vue';
import PageIntro from '@/components/site/PageIntro.vue';
import SiteButton from '@/components/site/SiteButton.vue';
import SiteCard from '@/components/site/SiteCard.vue';
import { useI18n } from '@/i18n';
import { garajyFeatures } from '@/mocks/site';
import { garageLogin, garageRegister } from '@/navigation/site';

// Mawqif | Why Garajy? (13:170)
const { t } = useI18n();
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
                v-for="feature in garajyFeatures"
                :key="feature.icon"
                :feature="feature"
                layout="stack"
            />
        </div>

        <!-- Get started with Garajy -->
        <SiteCard
            tone="green"
            class="flex flex-col gap-4 p-[21px] md:flex-row md:items-center md:justify-between"
        >
            <div>
                <h2 class="text-[27px] leading-[1.32] font-bold text-site-ink">
                    {{ t('site.why.ctaTitle') }}
                </h2>
                <p
                    class="mt-1 text-lg leading-[1.32] font-medium text-site-muted"
                >
                    {{ t('site.why.ctaBody') }}
                </p>
            </div>
            <div class="flex flex-wrap gap-[7px]">
                <SiteButton
                    :href="garageRegister()"
                    size="sm"
                    icon="arrow"
                    class="rounded-control"
                >
                    {{ t('site.nav.register') }}
                </SiteButton>
                <SiteButton
                    :href="garageLogin()"
                    variant="outline"
                    size="sm"
                    class="rounded-control"
                >
                    {{ t('site.dashboardLogin') }}
                </SiteButton>
            </div>
        </SiteCard>
    </div>
</template>
