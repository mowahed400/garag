<script setup lang="ts">
withDefaults(
    defineProps<{
        title: string;
        body?: string;
        /** 15px ink body (profile summaries, garage tabs, wizard review). */
        compact?: boolean;
        /** 16px title and 15px muted body (messages, roles, audit log). */
        small?: boolean;
        /** Outcome boxes: green after success, red after a failure. */
        tone?: 'brand' | 'success' | 'danger';
    }>(),
    { compact: false, small: false, tone: 'brand' },
);
</script>

<template>
    <!-- Explanation box at the bottom of most screens -->
    <aside
        :class="[
            'flex flex-col gap-[7px] rounded-info p-3.5',
            {
                brand: 'bg-brand-soft',
                success: 'bg-success-soft',
                danger: 'bg-danger-soft',
            }[tone],
        ]"
    >
        <h2
            :class="[
                {
                    brand: 'text-ink',
                    success: 'text-success',
                    danger: 'text-danger',
                }[tone],
                small ? 'text-body font-bold' : 'text-title font-extrabold',
            ]"
        >
            {{ title }}
        </h2>
        <p
            v-if="body"
            :class="[
                'font-medium',
                compact ? 'text-ink' : 'text-ink-muted',
                compact || small ? 'text-control' : 'text-body',
            ]"
        >
            {{ body }}
        </p>
        <slot />
    </aside>
</template>
