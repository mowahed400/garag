<script setup lang="ts">
defineProps<{ title: string; body?: string }>();
</script>

<template>
    <!-- Explanation box at the bottom of most screens -->
    <aside class="flex flex-col gap-[7px] rounded-info bg-brand-soft p-3.5">
        <h2 class="text-title font-extrabold text-ink">{{ title }}</h2>
        <p v-if="body" class="text-body font-medium text-ink-muted">
            {{ body }}
        </p>
        <slot />
    </aside>
</template>
