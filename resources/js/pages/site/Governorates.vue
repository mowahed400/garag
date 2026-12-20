<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import IconTile from '@/components/site/IconTile.vue';
import PageIntro from '@/components/site/PageIntro.vue';
import SiteButton from '@/components/site/SiteButton.vue';
import SiteCard from '@/components/site/SiteCard.vue';
import SitePill from '@/components/site/SitePill.vue';
import { useI18n } from '@/i18n';
import { garagesIn, governorates } from '@/mocks/site';
import { explore } from '@/routes/site';

// Mawqif | Governorates (13:44)
const { t, tl } = useI18n();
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
            <h2 class="text-[31px] leading-[1.32] font-extrabold text-site-ink">
                {{ t('site.governorates.choose') }}
            </h2>
            <SitePill tone="muted" size="md">{{ t('site.demoData') }}</SitePill>
        </div>

        <div class="grid gap-4 md:grid-cols-2">
            <SiteCard
                v-for="governorate in governorates"
                :key="governorate.slug"
                :tone="garagesIn(governorate.slug).length ? 'green' : 'white'"
                class="flex flex-col gap-2.5 p-[21px]"
            >
                <div class="flex items-center justify-between">
                    <IconTile name="pin" size="lg" />
                    <SitePill
                        :tone="
                            garagesIn(governorate.slug).length
                                ? 'green'
                                : 'muted'
                        "
                        size="md"
                    >
                        {{ tl(governorate.status) }}
                    </SitePill>
                </div>
                <h3
                    class="text-[33px] leading-[1.32] font-extrabold text-site-ink"
                >
                    {{ tl(governorate.name) }}
                </h3>
                <p class="text-lg leading-[1.32] font-medium text-site-muted">
                    {{ tl(governorate.description) }}
                </p>
                <SiteButton
                    :href="explore(governorate.slug)"
                    variant="soft"
                    size="sm"
                    icon="arrow"
                    class="mt-auto self-end"
                >
                    {{ tl(governorate.cta) }}
                </SiteButton>
            </SiteCard>
        </div>

        <p class="text-base leading-[1.32] font-medium text-site-muted">
            {{ t('site.governorates.note') }}
        </p>
    </div>
</template>
