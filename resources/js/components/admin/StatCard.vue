<script setup lang="ts">
withDefaults(
    defineProps<{
        label: string;
        value: string;
        hint?: string;
        /** Dark navy featured card (one per KPI row in the design). */
        dark?: boolean;
    }>(),
    { dark: false },
);
</script>

<template>
    <div
        :class="[
            'flex min-w-0 flex-col gap-1 rounded-stat p-[15px]',
            dark ? 'bg-navy' : 'border border-line bg-white',
        ]"
    >
        <p
            :class="[
                'text-label font-bold',
                dark ? 'text-navy-fg' : 'text-ink-muted',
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
                'text-small font-medium',
                dark ? 'text-navy-fg' : 'text-ink-muted',
            ]"
        >
            {{ hint }}
        </p>
        <slot />
    </div>
</template>
