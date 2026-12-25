<script setup lang="ts">
import { usePage } from '@inertiajs/vue3';
import { computed } from 'vue';
import AssistantWidget from '@/components/site/AssistantWidget.vue';
import SiteFooter from '@/components/site/SiteFooter.vue';
import SiteHeader from '@/components/site/SiteHeader.vue';

/**
 * Shell of the Mawqif public website (pages under pages/site/):
 * header, page content, footer and the floating assistant.
 * Inner pages sit on the grey surface; Home and Apps are white in the design.
 */
const page = usePage();
const white = computed(() =>
    ['site/Home', 'site/Apps'].includes(page.component),
);
</script>

<template>
    <div class="flex min-h-dvh flex-col bg-white font-sans text-site-ink">
        <SiteHeader />
        <main class="flex-1" :class="{ 'bg-site-surface': !white }">
            <slot />
        </main>
        <SiteFooter />
        <AssistantWidget />
    </div>
</template>
