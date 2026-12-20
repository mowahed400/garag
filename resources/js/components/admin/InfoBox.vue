<script setup lang="ts">
withDefaults(
    defineProps<{
        title: string;
        body?: string;
        /** 15px body text (profile summaries) instead of 16px. */
        compact?: boolean;
    }>(),
    { compact: false },
);
</script>

<template>
    <!-- Explanation box at the bottom of most screens -->
    <aside class="flex flex-col gap-[7px] rounded-info bg-brand-soft p-3.5">
        <h2 class="text-title font-extrabold text-ink">{{ title }}</h2>
        <p
            v-if="body"
            :class="[
                'font-medium text-ink-muted',
                compact ? 'text-control' : 'text-body',
            ]"
        >
            {{ body }}
        </p>
        <slot />
    </aside>
</template>
