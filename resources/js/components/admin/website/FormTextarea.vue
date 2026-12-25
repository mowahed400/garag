<script setup lang="ts">
/** Multi-line FormInput that grows with its text. */
const model = defineModel<string>();
</script>

<template>
    <textarea
        v-model="model"
        rows="2"
        class="field-sizing-content w-full rounded-chip border border-line bg-canvas p-2 text-body font-medium text-ink outline-none placeholder:text-ink-muted focus:border-brand aria-invalid:border-danger"
    />
</template>
