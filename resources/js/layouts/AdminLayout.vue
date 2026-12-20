<script setup lang="ts">
import { computed } from 'vue';
import AdminSidebar from '@/components/admin/AdminSidebar.vue';
import AdminTopBar from '@/components/admin/AdminTopBar.vue';
import type { Localized, TranslationKey } from '@/i18n';

/** A breadcrumb segment: a translation key, or bilingual mock text. */
export type BreadcrumbPart = TranslationKey | Localized;

const props = defineProps<{
    /** Segments after "الإدارة المركزية". */
    breadcrumbs?: BreadcrumbPart[];
}>();

const breadcrumbs = computed(() => props.breadcrumbs ?? []);
</script>

<template>
    <!--
        Shell of every admin screen (Figma frame 1440×960: sidebar 242px +
        workspace). The sidebar is first in the DOM, so it sits on the right
        in Arabic (RTL) and on the left in English (LTR). The design is
        desktop-only; below 1200px the page scrolls horizontally.
    -->
    <div class="flex min-h-screen min-w-[1200px] bg-canvas text-ink">
        <AdminSidebar />
        <div class="flex min-w-0 flex-1 flex-col">
            <AdminTopBar :breadcrumbs="breadcrumbs" />
            <main class="flex flex-1 flex-col gap-4 p-7">
                <slot />
            </main>
        </div>
    </div>
</template>
