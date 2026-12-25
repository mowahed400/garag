<script setup lang="ts">
/**
 * Native select styled as the design's "Choose governorate ▾" field (14:470).
 */
defineProps<{
    options: { value: string; label: string }[];
    placeholder: string;
    invalid?: boolean;
}>();

const model = defineModel<string>({ default: '' });
</script>

<template>
    <div class="relative">
        <select
            v-model="model"
            class="h-11 w-full appearance-none rounded-control border bg-site-field ps-[13px] pe-9 text-base font-medium transition-colors outline-none focus:border-site-green focus:ring-3 focus:ring-site-green/15"
            :class="[
                invalid ? 'border-danger' : 'border-site-field-line',
                model ? 'text-site-ink' : 'text-site-field-hint',
            ]"
            :aria-invalid="invalid || undefined"
        >
            <option value="" disabled>{{ placeholder }}</option>
            <option
                v-for="option in options"
                :key="option.value"
                :value="option.value"
                class="text-site-ink"
            >
                {{ option.label }}
            </option>
        </select>
        <span
            class="pointer-events-none absolute end-[13px] top-1/2 -translate-y-1/2 text-site-muted"
            aria-hidden="true"
        >
            ▾
        </span>
    </div>
</template>
