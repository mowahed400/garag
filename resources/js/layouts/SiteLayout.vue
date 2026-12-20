<script setup lang="ts">
import AssistantWidget from '@/components/site/AssistantWidget.vue';
import SiteFooter from '@/components/site/SiteFooter.vue';
import SiteHeader from '@/components/site/SiteHeader.vue';

/**
 * Shell of the مَوقِف public website (pages under pages/site/):
 * header, page content, footer and the floating assistant.
 */
</script>

<template>
    <div class="flex min-h-dvh flex-col bg-white font-sans text-site-ink">
        <SiteHeader />
        <main class="flex-1">
            <slot />
        </main>
        <SiteFooter />
        <AssistantWidget />
    </div>
</template>
