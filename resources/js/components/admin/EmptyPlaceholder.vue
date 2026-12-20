<script setup lang="ts">
import AppIcon from '@/components/admin/AppIcon.vue';
import type { IconName } from '@/components/admin/AppIcon.vue';

withDefaults(defineProps<{ title: string; body?: string; icon?: IconName }>(), {
    icon: 'clock',
});
</script>

<template>
    <div
        class="flex flex-col items-center gap-2 rounded-card border border-dashed border-line bg-white px-6 py-16 text-center"
    >
        <span class="flex rounded-info bg-brand-soft p-[9px] text-brand">
            <AppIcon :name="icon" class="text-brand" />
        </span>
        <h2 class="text-title font-extrabold text-ink">{{ title }}</h2>
        <p v-if="body" class="max-w-md text-body font-medium text-ink-muted">
            {{ body }}
        </p>
    </div>
</template>
