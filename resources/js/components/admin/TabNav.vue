<script setup lang="ts">
import { Link } from '@inertiajs/vue3';
import type { InertiaLinkProps } from '@inertiajs/vue3';
import { useCurrentUrl } from '@/composables/useCurrentUrl';

export type TabItem = {
    label: string;
    href?: NonNullable<InertiaLinkProps['href']>;
    /** Overrides URL matching (e.g. a tab that covers several URLs). */
    active?: boolean;
    /** Designed tab with no screen behind it: shown but not clickable. */
    inactive?: boolean;
};

defineProps<{ items: TabItem[]; label?: string }>();

const { isCurrentUrl } = useCurrentUrl();

function isActive(item: TabItem): boolean {
    return item.active ?? (item.href ? isCurrentUrl(item.href) : false);
}

const base =
    'rounded-control px-[15px] py-[9px] text-control font-bold whitespace-nowrap text-ink';
</script>

<template>
    <!-- التبويبات: route-based tabs -->
    <nav class="flex flex-wrap items-center gap-3" :aria-label="label">
        <template v-for="item in items" :key="item.label">
            <span
                v-if="isActive(item)"
                :class="[base, 'bg-brand-soft']"
                aria-current="page"
            >
                {{ item.label }}
            </span>
            <Link
                v-else-if="item.href && !item.inactive"
                :href="item.href"
                :class="[base, 'border border-line bg-white hover:bg-canvas']"
                preserve-scroll
            >
                {{ item.label }}
            </Link>
            <span
                v-else
                :class="[
                    base,
                    'cursor-not-allowed border border-line bg-white',
                ]"
                aria-disabled="true"
            >
                {{ item.label }}
            </span>
        </template>
    </nav>
</template>
