<script setup lang="ts">
import { Link } from '@inertiajs/vue3';
import type { InertiaLinkProps } from '@inertiajs/vue3';
import { useSiteI18n } from '@/i18n/site';
import { home } from '@/routes';

/**
 * Page intro (e.g. 14:447): breadcrumb "Home / …", page title and lead.
 * Inner pages only; the home page has the hero instead.
 */
defineProps<{
    title: string;
    subtitle?: string;
    /** Trail after Home; the last item is the current page. */
    trail: { label: string; href?: InertiaLinkProps['href'] }[];
}>();

const { t } = useSiteI18n();
</script>

<template>
    <section class="bg-site-intro">
        <div
            class="site-container flex flex-col gap-[5px] pt-[29px] pb-7 md:pb-[29px]"
        >
            <nav :aria-label="t('site.crumb.home')">
                <ol
                    class="flex flex-wrap items-center gap-x-2 text-[15px] leading-[1.32] font-bold text-site-green"
                >
                    <li>
                        <Link :href="home()" class="hover:underline">
                            {{ t('site.crumb.home') }}
                        </Link>
                    </li>
                    <li
                        v-for="(item, i) in trail"
                        :key="i"
                        class="flex items-center gap-x-2"
                    >
                        <span aria-hidden="true">/</span>
                        <Link
                            v-if="item.href"
                            :href="item.href"
                            class="hover:underline"
                        >
                            {{ item.label }}
                        </Link>
                        <span v-else aria-current="page">{{ item.label }}</span>
                    </li>
                </ol>
            </nav>
            <h1
                class="text-[34px] leading-[1.2] font-extrabold text-site-ink md:text-site-h1"
            >
                {{ title }}
            </h1>
            <p
                v-if="subtitle"
                class="text-[17px] leading-[1.32] font-medium text-site-muted md:text-site-lead"
            >
                {{ subtitle }}
            </p>
        </div>
    </section>
</template>
