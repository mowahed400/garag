<script setup lang="ts">
defineOptions({ inheritAttrs: true });
const model = defineModel<string>();
</script>

<template>
    <input
        v-model="model"
        class="w-full rounded-control border border-line bg-canvas p-3.5 text-body font-medium text-ink outline-none placeholder:text-ink-muted focus:border-brand aria-invalid:border-danger"
    />
</template>
