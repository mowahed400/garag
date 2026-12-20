<script setup lang="ts">
import { useId } from 'vue';

/**
 * Labelled form field of the garage portal forms (e.g. mobile number, 14:459):
 * 22px label, 44px control, optional inline error (not in the design).
 * The default slot receives the generated id for the control.
 */
defineProps<{ label: string; error?: string }>();

const id = useId();
</script>

<template>
    <div class="flex flex-col gap-1">
        <label
            :for="id"
            class="text-base leading-[1.32] font-bold text-site-ink"
        >
            {{ label }}
        </label>
        <slot
            :id="id"
            :invalid="Boolean(error)"
            :described-by="error ? `${id}-error` : undefined"
        />
        <p
            v-if="error"
            :id="`${id}-error`"
            class="text-sm leading-[1.32] font-medium text-danger"
        >
            {{ error }}
        </p>
    </div>
</template>
