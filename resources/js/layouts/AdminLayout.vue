<script setup lang="ts">
import { router } from '@inertiajs/vue3';
import { computed, onUnmounted, ref } from 'vue';
import AdminSidebar from '@/components/admin/AdminSidebar.vue';
import AdminTopBar from '@/components/admin/AdminTopBar.vue';
import { Toaster } from '@/components/ui/sonner';
import { useI18n } from '@/i18n';
import type { Localized, TranslationKey } from '@/i18n';

/** A breadcrumb segment: a translation key, or bilingual mock text. */
export type BreadcrumbPart = TranslationKey | Localized;

const props = defineProps<{
    /** Segments after "Central administration". */
    breadcrumbs?: BreadcrumbPart[];
}>();

const breadcrumbs = computed(() => props.breadcrumbs ?? []);

const { dir } = useI18n();

// Mobile navigation drawer; closes whenever a page is visited.
const navOpen = ref(false);
const stopListening = router.on('navigate', () => (navOpen.value = false));
onUnmounted(stopListening);
</script>

<template>
    <!--
        Shell of every admin screen. At ≥ lg it matches the Figma frame
        (sidebar 242px + workspace); below lg the sidebar becomes a drawer.
        The sidebar is first in the DOM, so it sits on the right in Arabic
        (RTL) and on the left in English (LTR).
    -->
    <div class="flex min-h-screen bg-canvas text-ink">
        <AdminSidebar v-model:open="navOpen" />
        <div class="flex min-w-0 flex-1 flex-col">
            <AdminTopBar
                :breadcrumbs="breadcrumbs"
                @open-nav="navOpen = true"
            />
            <main class="flex min-w-0 flex-1 flex-col gap-4 p-4 sm:p-7">
                <slot />
            </main>
        </div>
        <!-- Toasts for front-end only actions (e.g. Save draft) -->
        <Toaster position="bottom-center" :dir="dir" rich-colors />
    </div>
</template>
