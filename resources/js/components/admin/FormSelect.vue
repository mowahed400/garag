<script setup lang="ts">
export type SelectOption = { value: string; label: string };

defineProps<{ options: SelectOption[] }>();
const model = defineModel<string>();
</script>

<template>
    <!-- Native select styled like the design's "value ▾" field -->
    <div class="relative">
        <select
            v-model="model"
            class="w-full appearance-none rounded-chip border border-line bg-canvas p-2 pe-7 text-body font-medium text-ink outline-none focus:border-brand"
        >
            <option
                v-for="option in options"
                :key="option.value"
                :value="option.value"
            >
                {{ option.label }}
            </option>
        </select>
        <span
            class="pointer-events-none absolute inset-y-0 end-2 flex items-center text-body text-ink"
            aria-hidden="true"
            >▾</span
        >
    </div>
</template>
