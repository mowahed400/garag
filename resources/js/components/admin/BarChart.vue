<script setup lang="ts">
import { computed } from 'vue';

export type Bar = {
    label: string;
    value: number;
    /** Text above the bar; defaults to the raw value. */
    display?: string;
};

const props = withDefaults(
    defineProps<{
        bars: Bar[];
        /** Height in px of the tallest bar (design: 110px). */
        maxHeight?: number;
        /** Highlight the last bar in brand purple (the current day). */
        highlightLast?: boolean;
        /** Unit caption under the chart, e.g. "million IQD". */
        unit?: string;
    }>(),
    { maxHeight: 110, highlightLast: true },
);

const max = computed(() => Math.max(...props.bars.map((bar) => bar.value), 0));

function height(value: number): number {
    return max.value === 0
        ? 0
        : Math.round((value / max.value) * props.maxHeight);
}
</script>

<template>
    <div class="flex flex-col gap-[9px]">
        <!-- Time axis runs left to right in both languages, as in the design -->
        <div class="flex items-end gap-3" dir="ltr">
            <div
                v-for="(bar, index) in bars"
                :key="bar.label"
                class="flex min-w-0 flex-1 flex-col items-center gap-1"
            >
                <span class="text-caption font-bold text-ink-muted">
                    {{ bar.display ?? bar.value }}
                </span>
                <span
                    :class="[
                        'w-7 rounded-bar',
                        highlightLast && index === bars.length - 1
                            ? 'bg-brand'
                            : 'bg-brand-chart',
                    ]"
                    :style="{ height: `${height(bar.value)}px` }"
                    :title="`${bar.label}: ${bar.display ?? bar.value}`"
                />
                <span class="text-caption font-medium text-ink">
                    {{ bar.label }}
                </span>
            </div>
        </div>
        <p v-if="unit" class="text-caption font-medium text-ink-muted">
            {{ unit }}
        </p>
    </div>
</template>
