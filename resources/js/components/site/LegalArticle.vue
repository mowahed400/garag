<script setup lang="ts">
import { Link } from '@inertiajs/vue3';
import { useSiteI18n } from '@/i18n/site';
import type { SiteSection } from '@/types/site';
import { useCurrentUrl } from '@/composables/useCurrentUrl';
import { privacy, terms } from '@/routes/site';
import SiteCard from './SiteCard.vue';

/**
 * Legal article and navigation (14:195): article with a draft note, and a sticky
 * side nav linking the two legal pages and this page's sections.
 */
defineProps<{ sections: SiteSection[] }>();

const { t } = useSiteI18n();
const { isCurrentUrl } = useCurrentUrl();

const pages = [
    { label: 'site.footer.privacy', href: privacy() },
    { label: 'site.footer.terms', href: terms() },
] as const;
</script>

<template>
    <div class="site-container grid gap-6 py-8 lg:grid-cols-[300px_1fr]">
        <SiteCard as="article" class="flex flex-col gap-[19px] p-6 md:p-[29px]">
            <p
                class="rounded-control bg-site-green-soft px-3 py-[9px] text-[15px] leading-[1.4] font-medium text-site-ink"
            >
                {{ t('site.legal.draft') }}
            </p>
            <section
                v-for="section in sections"
                :id="`section-${section.id}`"
                :key="section.id"
                class="scroll-mt-24"
            >
                <h2 class="text-[21px] leading-[1.38] font-bold text-site-ink">
                    {{ section.title }}
                </h2>
                <p
                    class="mt-1 text-[17px] leading-[1.4] font-medium text-site-muted"
                >
                    {{ section.body }}
                </p>
            </section>
        </SiteCard>

        <SiteCard
            as="nav"
            class="order-first flex flex-col gap-3 self-start p-6 lg:sticky lg:top-[93px]"
            :aria-label="t('site.legal.nav')"
        >
            <h2 class="text-xl leading-[1.32] font-extrabold text-site-ink">
                {{ t('site.legal.nav') }}
            </h2>
            <Link
                v-for="page in pages"
                :key="page.label"
                :href="page.href"
                class="flex h-[39px] items-center rounded-chip px-2.5 text-[17px] font-bold transition-colors"
                :class="
                    isCurrentUrl(page.href)
                        ? 'bg-site-green-soft text-site-green'
                        : 'bg-site-surface text-site-ink hover:bg-site-green-tint'
                "
                :aria-current="isCurrentUrl(page.href) ? 'page' : undefined"
            >
                {{ t(page.label) }}
            </Link>
            <hr class="border-site-line" />
            <p class="text-[17px] font-bold text-site-ink">
                {{ t('site.legal.onThisPage') }}
            </p>
            <a
                v-for="section in sections"
                :key="section.id"
                :href="`#section-${section.id}`"
                class="flex h-[30px] items-center rounded-chip px-2 text-base font-medium text-site-muted hover:bg-site-surface"
            >
                {{ section.title }}
            </a>
        </SiteCard>
    </div>
</template>
