<script setup lang="ts">
defineProps<{
    title: string;
    subtitle?: string;
}>();
</script>

<template>
    <!-- عنوان الصفحة: title + description, actions at the end of the row -->
    <div class="flex items-center gap-3">
        <div class="flex min-w-0 flex-1 flex-col gap-[3px]">
            <h1 class="text-display font-extrabold text-ink">{{ title }}</h1>
            <p v-if="subtitle" class="text-body font-medium text-ink-muted">
                {{ subtitle }}
            </p>
        </div>
        <div v-if="$slots.actions" class="flex shrink-0 items-center gap-3">
            <slot name="actions" />
        </div>
    </div>
</template>
