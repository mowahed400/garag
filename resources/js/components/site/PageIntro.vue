<script setup lang="ts">
import { Link } from '@inertiajs/vue3';
import type { InertiaLinkProps } from '@inertiajs/vue3';
import { useI18n } from '@/i18n';
import { home } from '@/routes';

/**
 * مقدمة الصفحة (e.g. 14:447): breadcrumb "الرئيسية / …", page title and lead.
 * Inner pages only; the home page has the hero instead.
 */
defineProps<{
    title: string;
    subtitle?: string;
    /** Trail after الرئيسية; the last item is the current page. */
    trail: { label: string; href?: InertiaLinkProps['href'] }[];
}>();

const { t } = useI18n();
</script>

<template>
    <section class="border-b border-site-line bg-site-surface">
        <div class="site-container flex flex-col gap-1 pt-7 pb-7 md:pb-[29px]">
            <nav :aria-label="t('site.crumb.home')">
                <ol
                    class="flex flex-wrap items-center gap-x-2 text-[15px] leading-[1.32] font-medium text-site-muted"
                >
                    <li>
                        <Link :href="home()" class="hover:text-site-green">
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
                            class="hover:text-site-green"
                        >
                            {{ item.label }}
                        </Link>
                        <span v-else aria-current="page">{{ item.label }}</span>
                    </li>
                </ol>
            </nav>
            <h1
                class="mt-1 text-[32px] leading-[1.32] font-extrabold text-site-ink md:text-site-h1"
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
