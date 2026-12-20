<script setup lang="ts">
export type BadgeTone = 'success' | 'warning' | 'danger' | 'brand' | 'neutral';

withDefaults(defineProps<{ label: string; tone?: BadgeTone }>(), {
    tone: 'neutral',
});
</script>

<template>
    <span
        :class="[
            'inline-flex rounded-chip px-[9px] py-[5px] text-small font-bold whitespace-nowrap',
            {
                success: 'bg-success-soft text-success',
                warning: 'bg-warning-soft text-warning',
                danger: 'bg-danger-soft text-danger',
                brand: 'bg-brand-soft text-brand',
                neutral: 'bg-canvas text-ink-muted',
            }[tone],
        ]"
    >
        {{ label }}
    </span>
</template>
