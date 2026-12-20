<script setup lang="ts">
withDefaults(defineProps<{ columns?: 3 | 4 }>(), { columns: 4 });
</script>

<template>
    <!-- KPIs: 3–4 KPI cards in one row on desktop, 2 on tablet, 1 on mobile -->
    <div
        :class="[
            'grid grid-cols-1 gap-3 sm:grid-cols-2',
            columns === 3 ? 'xl:grid-cols-3' : 'xl:grid-cols-4',
        ]"
    >
        <slot />
    </div>
</template>
