<script setup lang="ts">
import { Head, Link } from '@inertiajs/vue3';
import { storeToRefs } from 'pinia';
import { computed, watch } from 'vue';
import GarageRow from '@/components/site/GarageRow.vue';
import IconTile from '@/components/site/IconTile.vue';
import MapIllustration from '@/components/site/MapIllustration.vue';
import PageIntro from '@/components/site/PageIntro.vue';
import SiteButton from '@/components/site/SiteButton.vue';
import SiteCard from '@/components/site/SiteCard.vue';
import SiteIcon from '@/components/site/SiteIcon.vue';
import SitePill from '@/components/site/SitePill.vue';
import { useSiteI18n } from '@/i18n/site';
import { explore } from '@/routes/site';
import { useExploreStore } from '@/stores/explore';
import type { SiteGarage, SiteGovernorate, SiteService } from '@/types/site';

/**
 * Explore locations of a governorate (Baghdad 13:2, empty Basra 13:86). the selected garage is shared by the map and the list through
 * the explore store.
 */
const props = defineProps<{
    governorate: SiteGovernorate;
    governorates: SiteGovernorate[];
    garages: SiteGarage[];
    services: SiteService[];
    /** Another governorate to offer when this one has no garages. */
    alternative: SiteGovernorate | null;
}>();

const { t, tn } = useSiteI18n();
const exploreStore = useExploreStore();
const { selectedId } = storeToRefs(exploreStore);

const name = computed(() => props.governorate.name);

watch(
    () => props.governorate.slug,
    () => exploreStore.clear(),
    { immediate: true },
);
</script>

<template>
    <Head :title="t('site.explore.title', { name })" />

    <PageIntro
        :title="t('site.explore.title', { name })"
        :subtitle="t('site.explore.subtitle')"
        :trail="[{ label: t('site.nav.explore') }]"
    />

    <div class="site-container flex flex-col gap-4 pt-[31px] pb-8">
        <!-- Filter by governorate and service -->
        <div class="flex flex-wrap items-center justify-between gap-4">
            <div
                class="flex flex-wrap items-center gap-2"
                role="group"
                :aria-label="t('site.explore.governorate')"
            >
                <span class="text-lg font-bold text-site-ink">
                    {{ t('site.explore.governorate') }}
                </span>
                <Link
                    v-for="item in governorates"
                    :key="item.slug"
                    :href="explore(item.slug)"
                    preserve-scroll
                    class="inline-flex h-10 items-center gap-1.5 rounded-[10px] border px-4 text-base font-bold transition-colors"
                    :class="
                        item.slug === governorate.slug
                            ? 'border-site-green bg-site-green text-white'
                            : 'border-site-line bg-white text-site-ink hover:bg-site-surface'
                    "
                    :aria-current="
                        item.slug === governorate.slug ? 'page' : undefined
                    "
                >
                    <SiteIcon name="pin" :size="17" />
                    {{ item.name }}
                </Link>
            </div>

            <div
                class="flex flex-wrap gap-[7px]"
                role="group"
                :aria-label="t('site.explore.type')"
            >
                <span
                    v-for="service in services"
                    :key="service.id"
                    class="inline-flex h-9 items-center gap-1.5 rounded-[10px] px-3 text-base font-bold"
                    :class="
                        service.available
                            ? 'bg-site-green-soft text-site-green'
                            : 'cursor-not-allowed bg-white text-site-muted'
                    "
                    :aria-disabled="!service.available || undefined"
                >
                    <SiteIcon :name="service.icon" :size="17" />
                    {{ service.chip }}
                </span>
            </div>
        </div>

        <!-- Map and governorate results -->
        <div
            class="grid items-start gap-4 lg:grid-cols-[minmax(0,435fr)_minmax(0,829fr)]"
        >
            <!-- Garage results -->
            <SiteCard class="flex flex-col gap-2.5 rounded-[17px] p-[21px]">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <h2
                        class="text-[25px] leading-[1.32] font-bold text-site-ink"
                    >
                        {{ t('site.explore.resultsTitle', { name }) }}
                    </h2>
                    <SitePill tone="green" size="md">
                        {{
                            garages.length
                                ? tn('site.explore.count', garages.length)
                                : t('site.explore.none')
                        }}
                    </SitePill>
                </div>

                <ul v-if="garages.length" class="flex flex-col gap-2.5">
                    <li v-for="garage in garages" :key="garage.id">
                        <GarageRow
                            :garage="garage"
                            compact
                            selectable
                            :selected="garage.id === selectedId"
                            @select="exploreStore.select"
                        />
                    </li>
                </ul>

                <div v-else class="flex flex-col items-start gap-2 px-2.5 py-4">
                    <p
                        class="text-[22px] leading-[1.32] font-bold text-site-ink"
                    >
                        {{ t('site.explore.emptyTitle', { name }) }}
                    </p>
                    <p
                        class="text-[17px] leading-[1.35] font-medium text-site-muted"
                    >
                        {{ t('site.explore.emptyBody') }}
                    </p>
                    <SiteButton
                        v-if="alternative"
                        :href="explore(alternative.slug)"
                        variant="primary"
                        size="sm"
                        icon="arrow"
                        class="mt-1"
                    >
                        {{ alternative.cta || alternative.name }}
                    </SiteButton>
                </div>
            </SiteCard>

            <!-- Map panel -->
            <SiteCard class="flex flex-col gap-2.5 rounded-[17px] p-[21px]">
                <div class="flex items-center justify-between gap-2">
                    <h2
                        class="text-[25px] leading-[1.32] font-bold text-site-ink"
                    >
                        {{ t('site.map.titleFor', { name }) }}
                    </h2>
                    <SitePill tone="muted" size="md">{{
                        t('site.demo')
                    }}</SitePill>
                </div>
                <MapIllustration
                    v-if="garages.length"
                    :garages="garages"
                    :city="governorate.slug"
                    :selected-id="selectedId"
                    selectable
                    class="aspect-[4/3] sm:aspect-[787/304]"
                    @select="exploreStore.select"
                />
                <!-- Map without locations (13:304) -->
                <div
                    v-else
                    class="flex min-h-[304px] flex-col items-center justify-center gap-2 rounded-xl bg-site-green-soft p-6 text-center"
                >
                    <IconTile name="pin" tone="white" size="lg" />
                    <p
                        class="text-[21px] leading-[1.32] font-bold text-site-ink"
                    >
                        {{ t('site.map.empty.title') }}
                    </p>
                    <p
                        class="text-[17px] leading-[1.32] font-medium text-site-muted"
                    >
                        {{ t('site.map.empty.body') }}
                    </p>
                </div>
            </SiteCard>
        </div>

        <p class="text-[15px] leading-[1.32] font-medium text-site-muted">
            {{ t('site.examplesNote') }}
        </p>
    </div>
</template>
