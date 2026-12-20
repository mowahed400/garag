<script setup lang="ts">
import { computed } from 'vue';

export type SelectOption = { value: string; label: string };

const props = defineProps<{
    options: SelectOption[];
    /** Shown (muted) while no option is chosen. */
    placeholder?: string;
    /** 30px field with 15px text (weekly hours rows). */
    compact?: boolean;
}>();
const model = defineModel<string>();

// id / aria-* go to the <select>, not the wrapper.
defineOptions({ inheritAttrs: false });

const selectedLabel = computed(
    () => props.options.find((option) => option.value === model.value)?.label,
);
</script>

<template>
    <!--
        The design's field reads "value ▾" (arrow right after the text). A
        transparent native <select> covers the box, so the browser's own
        picker, keyboard and screen-reader support stay intact.
    -->
    <div
        :class="[
            'relative flex min-w-0 rounded-chip border border-line bg-canvas focus-within:border-brand has-[[aria-invalid=true]]:border-danger',
            compact ? 'px-2 py-[4px]' : 'p-2',
        ]"
    >
        <span
            :class="[
                'truncate font-medium',
                compact ? 'text-control' : 'text-body',
                selectedLabel ? 'text-ink' : 'text-ink-muted',
            ]"
            aria-hidden="true"
        >
            {{ selectedLabel ?? placeholder ?? '' }} ▾
        </span>
        <select
            v-bind="$attrs"
            v-model="model"
            class="absolute inset-0 size-full cursor-pointer appearance-none opacity-0"
        >
            <option v-if="placeholder" value="" disabled>
                {{ placeholder }}
            </option>
            <option
                v-for="option in options"
                :key="option.value"
                :value="option.value"
            >
                {{ option.label }}
            </option>
        </select>
    </div>
</template>
