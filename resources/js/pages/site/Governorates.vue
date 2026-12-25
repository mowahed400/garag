<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import IconTile from '@/components/site/IconTile.vue';
import PageIntro from '@/components/site/PageIntro.vue';
import SiteButton from '@/components/site/SiteButton.vue';
import SiteCard from '@/components/site/SiteCard.vue';
import SitePill from '@/components/site/SitePill.vue';
import { useSiteI18n } from '@/i18n/site';
import { explore } from '@/routes/site';
import type { SiteGovernorate } from '@/types/site';

// Mawqif | Governorates (13:44)
defineProps<{ governorates: SiteGovernorate[] }>();

const { t, tn } = useSiteI18n();
</script>

<template>
    <Head :title="t('site.governorates.title')" />

    <PageIntro
        :title="t('site.governorates.title')"
        :subtitle="t('site.governorates.subtitle')"
        :trail="[{ label: t('site.nav.governorates') }]"
    />

    <div class="site-container flex flex-col gap-[17px] pt-[31px] pb-8">
        <div class="flex flex-wrap items-center justify-between gap-3">
            <h2 class="text-[30px] leading-[1.35] font-bold text-site-ink">
                {{ t('site.governorates.choose') }}
            </h2>
            <SitePill tone="white" size="md">{{ t('site.demoData') }}</SitePill>
        </div>

        <div class="grid gap-4 md:grid-cols-2">
            <SiteCard
                v-for="governorate in governorates"
                :key="governorate.slug"
                class="flex flex-col gap-2.5 rounded-[17px] p-[21px]"
            >
                <div class="flex items-center justify-between">
                    <IconTile name="pin" size="lg" />
                    <SitePill
                        :tone="governorate.garagesCount ? 'green' : 'muted'"
                        size="md"
                    >
                        {{
                            governorate.garagesCount
                                ? tn(
                                      'site.governorates.count',
                                      governorate.garagesCount,
                                  )
                                : t('site.governorates.none')
                        }}
                    </SitePill>
                </div>
                <h3
                    class="text-[32px] leading-[1.32] font-extrabold text-site-ink"
                >
                    {{ governorate.name }}
                </h3>
                <p class="text-lg leading-[1.32] font-medium text-site-muted">
                    {{ governorate.description }}
                </p>
                <SiteButton
                    :href="explore(governorate.slug)"
                    :variant="governorate.garagesCount ? 'primary' : 'muted'"
                    size="sm"
                    icon="arrow"
                    class="mt-auto self-start"
                >
                    {{ governorate.cta || governorate.name }}
                </SiteButton>
            </SiteCard>
        </div>

        <p class="text-base leading-[1.32] font-medium text-site-muted">
            {{ t('site.governorates.note') }}
        </p>
    </div>
</template>
