<script setup lang="ts">
withDefaults(
    defineProps<{
        /** 30px field with 15px text (weekly hours rows). */
        compact?: boolean;
    }>(),
    { compact: false },
);

const model = defineModel<string | number>();
</script>

<template>
    <input
        v-model="model"
        :class="[
            'w-full rounded-chip border border-line bg-canvas font-medium text-ink outline-none placeholder:text-ink-muted read-only:cursor-default focus:border-brand read-only:focus:border-line disabled:cursor-not-allowed disabled:text-ink-muted aria-invalid:border-danger',
            compact ? 'px-2 py-[4px] text-control' : 'p-2 text-body',
        ]"
    />
</template>
