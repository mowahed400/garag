<script setup lang="ts">
import { useI18n } from '@/i18n';

withDefaults(
    defineProps<{
        steps: string[];
        /** Zero-based index of the current step. */
        current: number;
        /** Optional design numbering, e.g. bank outcomes numbered 4. */
        numbers?: number[];
        /**
         * Add garage highlights the current step in ink; the transfer flow
         * uses brand purple text and a tighter gap.
         */
        tone?: 'ink' | 'brand';
    }>(),
    { tone: 'ink' },
);

const { n } = useI18n();
</script>

<template>
    <ol
        :class="[
            'flex flex-wrap items-center',
            tone === 'brand' ? 'gap-2' : 'gap-3',
        ]"
    >
        <li
            v-for="(step, index) in steps"
            :key="step"
            :class="[
                'rounded-control px-[15px] py-[9px] text-control font-bold whitespace-nowrap',
                index === current
                    ? [
                          'bg-brand-soft',
                          tone === 'brand' ? 'text-brand' : 'text-ink',
                      ]
                    : 'border border-line bg-white text-ink',
            ]"
            :aria-current="index === current ? 'step' : undefined"
        >
            {{ n(numbers?.[index] ?? index + 1) }}. {{ step }}
        </li>
    </ol>
</template>
