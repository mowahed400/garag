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
import { useI18n } from '@/i18n';
import type { GovernorateSlug } from '@/mocks/site';
import { garagesIn, governorates, services } from '@/mocks/site';
import { explore } from '@/routes/site';
import { useExploreStore } from '@/stores/explore';

/**
 * Explore locations · Baghdad (13:2) / · Basra (13:86). The governorate is in
 * the URL; the selected garage is shared by the map and the list through
 * the explore store.
 */
const props = defineProps<{ governorate: GovernorateSlug }>();

const { t, tl } = useI18n();
const exploreStore = useExploreStore();
const { selectedId } = storeToRefs(exploreStore);

const current = computed(() =>
    governorates.find((g) => g.slug === props.governorate)!,
);
const results = computed(() => garagesIn(props.governorate));
const name = computed(() => tl(current.value.name));

// The switch shows Baghdad first in Arabic reading order (as in the design).
const switchOrder: GovernorateSlug[] = ['baghdad', 'basra'];

watch(
    () => props.governorate,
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
                    v-for="slug in switchOrder"
                    :key="slug"
                    :href="explore(slug)"
                    preserve-scroll
                    class="inline-flex h-10 items-center gap-1.5 rounded-full border px-4 text-base font-bold transition-colors"
                    :class="
                        slug === governorate
                            ? 'border-site-green bg-site-green text-white'
                            : 'border-site-line bg-white text-site-ink hover:bg-site-surface'
                    "
                    :aria-current="slug === governorate ? 'page' : undefined"
                >
                    <SiteIcon name="pin" :size="17" />
                    {{ tl(governorates.find((g) => g.slug === slug)!.name) }}
                </Link>
            </div>

            <div
                class="flex flex-wrap gap-[7px]"
                role="group"
                :aria-label="t('site.explore.type')"
            >
                <span
                    v-for="service in services"
                    :key="service.kind"
                    class="inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-base font-bold"
                    :class="
                        service.available
                            ? 'border-site-green-line bg-site-green-soft text-site-green'
                            : 'cursor-not-allowed border-site-line bg-white text-site-muted'
                    "
                    :aria-disabled="!service.available || undefined"
                >
                    <SiteIcon :name="service.icon" :size="17" />
                    {{ tl(service.chip) }}
                </span>
            </div>
        </div>

        <!-- Map and governorate results -->
        <div
            class="grid items-start gap-4 lg:grid-cols-[minmax(0,435fr)_minmax(0,829fr)]"
        >
            <!-- Garage results -->
            <SiteCard class="flex flex-col gap-2.5 p-[21px]">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <h2
                        class="text-[26px] leading-[1.32] font-bold text-site-ink"
                    >
                        {{ t('site.explore.resultsTitle', { name }) }}
                    </h2>
                    <SitePill
                        :tone="results.length ? 'green' : 'muted'"
                        size="md"
                    >
                        {{
                            results.length
                                ? t('site.explore.count', {
                                      count: results.length,
                                  })
                                : t('site.explore.none')
                        }}
                    </SitePill>
                </div>

                <ul v-if="results.length" class="flex flex-col gap-2.5">
                    <li v-for="garage in results" :key="garage.id">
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
                        class="text-[23px] leading-[1.32] font-bold text-site-ink"
                    >
                        {{ t('site.explore.emptyTitle') }}
                    </p>
                    <p
                        class="text-[17px] leading-[1.35] font-medium text-site-muted"
                    >
                        {{ t('site.explore.emptyBody') }}
                    </p>
                    <SiteButton
                        :href="explore('baghdad')"
                        variant="soft"
                        size="sm"
                        icon="arrow"
                        class="mt-1 self-end"
                    >
                        {{ t('site.explore.exploreBaghdad') }}
                    </SiteButton>
                </div>
            </SiteCard>

            <!-- Map panel -->
            <SiteCard class="flex flex-col gap-2.5 p-[21px]">
                <div class="flex items-center justify-between gap-2">
                    <h2
                        class="text-[26px] leading-[1.32] font-bold text-site-ink"
                    >
                        {{ t('site.map.titleFor', { name }) }}
                    </h2>
                    <SitePill tone="muted" size="md">{{
                        t('site.demo')
                    }}</SitePill>
                </div>
                <MapIllustration
                    :garages="results"
                    :selected-id="selectedId"
                    selectable
                    class="aspect-[4/3] sm:aspect-[787/304]"
                    @select="exploreStore.select"
                >
                    <div
                        v-if="!results.length"
                        class="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-white/70 p-6 text-center backdrop-blur-[1px]"
                    >
                        <IconTile name="pin" size="lg" />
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
                </MapIllustration>
            </SiteCard>
        </div>

        <p class="text-[15px] leading-[1.32] font-medium text-site-muted">
            {{ t('site.examplesNote') }}
        </p>
    </div>
</template>
