<script setup lang="ts">
// 44px text input of the portal forms (full name field, 14:465).
defineProps<{ invalid?: boolean }>();

const model = defineModel<string>({ default: '' });
</script>

<template>
    <input
        v-model="model"
        class="h-11 w-full rounded-control border bg-site-field px-[13px] text-base font-medium text-site-ink transition-colors outline-none placeholder:text-site-field-hint focus:border-site-green focus:ring-3 focus:ring-site-green/15"
        :class="invalid ? 'border-danger' : 'border-site-field-line'"
        :aria-invalid="invalid || undefined"
    />
</template>
