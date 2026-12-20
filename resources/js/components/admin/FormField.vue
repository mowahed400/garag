<script setup lang="ts">
defineProps<{ label: string; for?: string; error?: string }>();
</script>

<template>
    <div class="flex min-w-0 flex-1 flex-col gap-1">
        <label :for="$props.for" class="text-label font-bold text-ink">
            {{ label }}
        </label>
        <slot />
        <p v-if="error" class="text-small font-medium text-danger">
            {{ error }}
        </p>
    </div>
</template>
