<script setup lang="ts">
defineProps<{ label: string; for: string; error?: string }>();
</script>

<template>
    <div class="flex flex-col gap-4">
        <label :for="$props.for" class="text-field-label font-bold text-ink">
            {{ label }}
        </label>
        <slot />
        <p v-if="error" class="-mt-2 text-label font-medium text-danger">
            {{ error }}
        </p>
    </div>
</template>
