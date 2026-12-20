<script setup lang="ts">
// Section title block of the home page: "01 / Services" + headline + lead.
defineProps<{ eyebrow?: string; title: string; subtitle?: string }>();
</script>

<template>
    <header class="flex flex-col gap-[5px] text-start">
        <p
            v-if="eyebrow"
            class="text-[15px] leading-[1.32] font-bold text-site-green"
        >
            {{ eyebrow }}
        </p>
        <h2
            class="text-[32px] leading-[1.12] font-extrabold text-balance text-site-ink md:text-[38px] xl:text-site-h2"
        >
            {{ title }}
        </h2>
        <p
            v-if="subtitle"
            class="mt-1 text-[17px] leading-[1.32] font-medium text-site-muted md:text-site-lead"
        >
            {{ subtitle }}
        </p>
    </header>
</template>
