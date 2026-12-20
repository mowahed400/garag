<script setup lang="ts">
import { Head, Link } from '@inertiajs/vue3';
import AppCard from '@/components/site/AppCard.vue';
import FeatureCard from '@/components/site/FeatureCard.vue';
import GarageRow from '@/components/site/GarageRow.vue';
import IconTile from '@/components/site/IconTile.vue';
import MapIllustration from '@/components/site/MapIllustration.vue';
import SectionHeading from '@/components/site/SectionHeading.vue';
import ServiceCard from '@/components/site/ServiceCard.vue';
import SiteButton from '@/components/site/SiteButton.vue';
import SiteCard from '@/components/site/SiteCard.vue';
import SiteIcon from '@/components/site/SiteIcon.vue';
import SitePill from '@/components/site/SitePill.vue';
import { useI18n } from '@/i18n';
import {
    apps,
    garagesIn,
    governorates,
    ownerSteps,
    services,
    trustPoints,
} from '@/mocks/site';
import { garageLogin, garageRegister } from '@/navigation/site';
import {
    apps as appsPage,
    explore,
    governorates as governoratesPage,
} from '@/routes/site';

// Mawqif | Public website (Figma 12:42)
const { t, tl, n } = useI18n();

const baghdad = garagesIn('baghdad');
const featured = baghdad[0];
const baghdadName = governorates.find((g) => g.slug === 'baghdad')!.name;
</script>

<template>
    <Head :title="t('site.home.title')" />

    <!-- Hero (12:44) -->
    <section class="bg-site-night text-white">
        <div class="site-container pt-10 pb-7 md:pt-[62px]">
            <div
                class="grid items-center gap-10 lg:grid-cols-[minmax(0,626fr)_minmax(0,590fr)] lg:gap-16"
            >
                <!-- Hero message -->
                <div class="flex flex-col items-start">
                    <SitePill
                        tone="night"
                        icon="pin"
                        class="bg-[#1c423c] text-site-mint-fg"
                    >
                        {{ t('site.hero.badge') }}
                    </SitePill>
                    <h1
                        class="mt-[19px] max-w-[11ch] text-[44px] leading-[1.12] font-extrabold text-balance sm:text-[58px] xl:text-site-hero ltr:max-w-[15ch]"
                    >
                        {{ t('site.hero.title') }}
                    </h1>
                    <p
                        class="mt-[19px] max-w-[626px] text-lg leading-[1.32] font-medium text-site-night-fg md:text-[22px]"
                    >
                        {{ t('site.hero.body') }}
                    </p>
                    <div class="mt-[19px] flex flex-wrap gap-2.5">
                        <SiteButton
                            :href="explore('baghdad')"
                            variant="mint"
                            size="lg"
                            icon="arrow"
                        >
                            {{ t('site.hero.explore') }}
                        </SiteButton>
                        <SiteButton
                            :href="appsPage()"
                            variant="ghost"
                            size="lg"
                            icon="download"
                        >
                            {{ t('site.hero.download') }}
                        </SiteButton>
                    </div>
                </div>

                <!-- Locations directory preview -->
                <div
                    class="flex flex-col gap-3 rounded-site-card border border-site-night-line bg-site-night-raised p-[15px]"
                >
                    <div class="flex items-center justify-between">
                        <p class="flex items-center gap-2 text-lg font-bold">
                            <SiteIcon
                                name="pin"
                                :size="18"
                                class="text-site-mint"
                            />
                            {{ t('site.map.title') }}
                        </p>
                        <SitePill tone="night">{{ t('site.demo') }}</SitePill>
                    </div>
                    <MapIllustration
                        :garages="baghdad"
                        :selected-id="featured.id"
                        show-user
                        class="aspect-[560/331]"
                    />
                    <div class="flex flex-wrap gap-2">
                        <SitePill tone="mint" icon="pin">{{
                            t('site.map.garages')
                        }}</SitePill>
                        <SitePill tone="night" icon="bolt">{{
                            t('site.map.charging')
                        }}</SitePill>
                        <SitePill tone="night" icon="fuel">{{
                            t('site.map.fuel')
                        }}</SitePill>
                    </div>
                </div>
            </div>

            <hr class="mt-7 border-site-night-line" />

            <!-- Experience summary -->
            <ul
                class="mt-7 flex flex-wrap gap-x-[18px] gap-y-2 text-base font-bold text-site-night-fg"
            >
                <li class="flex items-center gap-[7px]">
                    <SiteIcon name="plus" :size="17" class="text-site-mint" />
                    {{ t('site.hero.forOwners') }}
                </li>
                <li class="flex items-center gap-[7px]">
                    <SiteIcon name="pin" :size="17" class="text-site-mint" />
                    {{ t('site.hero.noSignup') }}
                </li>
            </ul>
        </div>
    </section>

    <!-- 01 Services (12:45) -->
    <section class="site-container flex flex-col gap-[26px] py-12 md:py-[62px]">
        <SectionHeading
            :eyebrow="t('site.services.eyebrow')"
            :title="t('site.services.title')"
            :subtitle="t('site.services.subtitle')"
        />
        <div class="grid gap-4 md:grid-cols-3">
            <ServiceCard
                v-for="service in services"
                :key="service.kind"
                :service="service"
            />
        </div>
    </section>

    <!-- 02 Locations directory (12:46) -->
    <section class="bg-site-surface">
        <div class="site-container flex flex-col gap-6 py-12 md:py-[62px]">
            <SectionHeading
                :eyebrow="t('site.directory.eyebrow')"
                :title="t('site.directory.title')"
                :subtitle="t('site.directory.subtitle')"
            />

            <div
                class="grid gap-5 lg:grid-cols-[minmax(0,910fr)_minmax(0,350fr)]"
            >
                <!-- Baghdad garages -->
                <SiteCard class="px-[21px] pt-[11px] pb-2.5">
                    <div
                        class="flex flex-wrap items-center justify-between gap-3 border-b border-site-line py-3"
                    >
                        <h3
                            class="text-2xl leading-[1.32] font-bold text-site-ink"
                        >
                            {{
                                t('site.directory.listTitle', {
                                    name: tl(baghdadName),
                                })
                            }}
                        </h3>
                        <div class="flex flex-wrap gap-2">
                            <SitePill tone="green">{{
                                t('site.directory.garages')
                            }}</SitePill>
                            <SitePill tone="outline">{{
                                t('site.directory.chargingSoon')
                            }}</SitePill>
                            <SitePill tone="outline">{{
                                t('site.directory.fuelSoon')
                            }}</SitePill>
                        </div>
                    </div>
                    <ul class="divide-y divide-site-line">
                        <li v-for="garage in baghdad" :key="garage.id">
                            <Link
                                :href="explore('baghdad')"
                                class="block rounded-chip transition-colors hover:bg-site-surface/70"
                            >
                                <GarageRow :garage="garage" />
                            </Link>
                        </li>
                    </ul>
                </SiteCard>

                <!-- Governorates and coverage -->
                <SiteCard tone="night" class="flex flex-col gap-4 p-[23px]">
                    <div class="flex items-center justify-between">
                        <IconTile name="pin" tone="night" />
                        <SitePill tone="night">{{ t('site.demo') }}</SitePill>
                    </div>
                    <h3 class="text-[29px] leading-[1.32] font-extrabold">
                        {{ t('site.directory.coverageTitle') }}
                    </h3>
                    <p
                        class="text-lg leading-[1.32] font-medium text-site-night-fg"
                    >
                        {{ t('site.directory.coverageBody') }}
                    </p>
                    <Link
                        :href="governoratesPage()"
                        class="flex h-[52px] items-center justify-between rounded-site-tile bg-site-night-line px-3.5 transition-colors hover:bg-site-night-line/80"
                    >
                        <span class="text-xl font-bold">{{
                            tl(baghdadName)
                        }}</span>
                        <SitePill tone="mint">{{
                            t('site.directory.shown')
                        }}</SitePill>
                    </Link>
                    <p
                        class="text-[15px] leading-[1.32] font-medium text-site-night-fg"
                    >
                        {{ t('site.directory.coverageNote') }}
                    </p>
                </SiteCard>
            </div>

            <p class="text-[15px] leading-[1.32] font-medium text-site-muted">
                {{ t('site.examplesNote') }}
            </p>
        </div>
    </section>

    <!-- 03 Why you're safe with us (12:47) -->
    <section class="site-container flex flex-col gap-[22px] py-12 md:py-14">
        <SectionHeading
            :eyebrow="t('site.trust.eyebrow')"
            :title="t('site.trust.title')"
            :subtitle="t('site.trust.subtitle')"
        />
        <div class="grid gap-4 md:grid-cols-3">
            <FeatureCard
                v-for="point in trustPoints"
                :key="point.icon"
                :feature="point"
            />
        </div>
    </section>

    <!-- 04 For garage owners (12:48) -->
    <section class="site-container pb-12 md:pb-[18px]">
        <div
            class="grid items-center gap-8 rounded-site-card border border-site-green-line bg-site-green-band p-6 md:p-[34px_36px] lg:grid-cols-[minmax(0,718fr)_minmax(0,418fr)] lg:gap-[72px]"
        >
            <div class="flex flex-col items-start">
                <p class="text-[15px] leading-[1.32] font-bold text-site-green">
                    {{ t('site.owners.eyebrow') }}
                </p>
                <h2
                    class="mt-3 text-[30px] leading-[1.32] font-extrabold text-site-ink md:text-[36px]"
                >
                    {{ t('site.owners.title') }}
                </h2>
                <p
                    class="mt-3 text-lg leading-[1.32] font-medium text-site-muted md:text-[19px]"
                >
                    {{ t('site.owners.body') }}
                </p>
                <div class="mt-3 flex flex-wrap gap-[9px]">
                    <SiteButton :href="garageRegister()" icon="arrow">
                        {{ t('site.nav.register') }}
                    </SiteButton>
                    <SiteButton
                        :href="garageLogin()"
                        variant="outline"
                        icon="sign"
                    >
                        {{ t('site.dashboardLogin') }}
                    </SiteButton>
                </div>
            </div>

            <!-- Garage registration steps -->
            <ol class="flex flex-col gap-2">
                <li
                    v-for="(step, i) in ownerSteps"
                    :key="i"
                    class="flex min-h-[62px] items-center gap-3 rounded-site-tile bg-site-green-tint px-3 py-2"
                >
                    <span
                        class="grid h-[33px] min-w-7 place-items-center rounded-[9px] bg-site-green-soft px-2 text-base font-extrabold text-site-green"
                    >
                        {{ n(i + 1, { minimumIntegerDigits: 2 }) }}
                    </span>
                    <div>
                        <p
                            class="text-lg leading-[1.32] font-bold text-site-ink"
                        >
                            {{ tl(step.title) }}
                        </p>
                        <p
                            class="text-[15px] leading-[1.32] font-medium text-site-muted"
                        >
                            {{ tl(step.body) }}
                        </p>
                    </div>
                </li>
            </ol>
        </div>
    </section>

    <!-- 05 Download the apps (12:49) -->
    <section class="site-container flex flex-col gap-6 py-12 md:py-14">
        <SectionHeading
            :eyebrow="t('site.apps.eyebrow')"
            :title="t('site.apps.title')"
            :subtitle="t('site.apps.subtitle')"
        />
        <div class="grid gap-4 lg:grid-cols-2">
            <AppCard v-for="app in apps" :key="app.id" :app="app" />
        </div>
    </section>
</template>
