<script setup lang="ts">
/** On/off setting with its label and an optional explanation. */
defineProps<{ label: string; hint?: string; error?: string }>();

const model = defineModel<boolean>({ default: false });
</script>

<template>
    <div class="flex min-w-0 flex-1 flex-col gap-1">
        <label class="flex cursor-pointer items-start gap-2.5">
            <input
                v-model="model"
                type="checkbox"
                role="switch"
                class="mt-0.5 size-[18px] shrink-0 accent-brand"
            />
            <span class="flex flex-col">
                <span class="text-label font-bold text-ink">{{ label }}</span>
                <span v-if="hint" class="text-small font-medium text-ink-muted">
                    {{ hint }}
                </span>
            </span>
        </label>
        <p v-if="error" class="text-small font-medium text-danger">
            {{ error }}
        </p>
    </div>
</template>
