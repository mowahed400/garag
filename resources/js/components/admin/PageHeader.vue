<script setup lang="ts">
defineProps<{
    title: string;
    subtitle?: string;
}>();
</script>

<template>
    <!-- عنوان الصفحة: title + description, actions at the end of the row -->
    <div class="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
        <div class="flex min-w-0 flex-1 flex-col gap-[3px]">
            <h1
                class="text-[28px] leading-[38px] font-extrabold text-ink sm:text-display sm:leading-[45px]"
            >
                {{ title }}
            </h1>
            <p v-if="subtitle" class="text-body font-medium text-ink-muted">
                {{ subtitle }}
            </p>
        </div>
        <div
            v-if="$slots.actions"
            class="flex shrink-0 flex-wrap items-center gap-3"
        >
            <slot name="actions" />
        </div>
    </div>
</template>
