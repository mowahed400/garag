<script setup lang="ts">
withDefaults(
    defineProps<{
        label: string;
        value: string;
        hint?: string;
        /** Dark navy featured card (one per KPI row in the design). */
        dark?: boolean;
        /** Brand-soft featured card without border (tab summaries). */
        soft?: boolean;
        /** 19px label and 16px hint (two-card tab summaries). */
        large?: boolean;
    }>(),
    { dark: false, soft: false, large: false },
);
</script>

<template>
    <div
        :class="[
            'flex min-w-0 flex-col rounded-stat p-[15px]',
            large ? 'gap-2 rounded-card p-4' : 'gap-1',
            dark
                ? 'bg-navy'
                : soft
                  ? 'border border-transparent bg-brand-soft'
                  : 'border border-line bg-white',
        ]"
    >
        <p
            :class="[
                large
                    ? 'text-title font-extrabold text-ink'
                    : 'text-label font-bold',
                !large && (dark ? 'text-navy-fg' : 'text-ink-muted'),
            ]"
        >
            {{ label }}
        </p>
        <p
            :class="[
                'text-kpi font-extrabold',
                dark ? 'text-white' : 'text-ink',
            ]"
        >
            {{ value }}
        </p>
        <p
            v-if="hint"
            :class="[
                'font-medium',
                large ? 'text-body' : 'text-small',
                dark ? 'text-navy-fg' : 'text-ink-muted',
            ]"
        >
            {{ hint }}
        </p>
        <slot />
    </div>
</template>
