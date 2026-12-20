<script setup lang="ts">
// 44px text input of the portal forms (حقل الاسم الكامل, 14:465).
defineProps<{ invalid?: boolean }>();

const model = defineModel<string>({ default: '' });
</script>

<template>
    <input
        v-model="model"
        class="h-11 w-full rounded-control border bg-white px-[13px] text-base font-medium text-site-ink transition-colors outline-none placeholder:text-site-muted/80 focus:border-site-green focus:ring-3 focus:ring-site-green/15"
        :class="invalid ? 'border-danger' : 'border-site-line'"
        :aria-invalid="invalid || undefined"
    />
</template>
