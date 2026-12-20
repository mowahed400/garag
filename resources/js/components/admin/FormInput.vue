<script setup lang="ts">
const model = defineModel<string | number>();

defineOptions({ inheritAttrs: true });
</script>

<template>
    <input
        v-model="model"
        class="w-full rounded-chip border border-line bg-canvas p-2 text-body font-medium text-ink outline-none placeholder:text-ink-muted read-only:cursor-default focus:border-brand read-only:focus:border-line aria-invalid:border-danger"
    />
</template>
