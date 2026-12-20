<script setup lang="ts">
withDefaults(
    defineProps<{
        title?: string;
        subtitle?: string;
        /** Tables use a tighter 5px gap; other cards 9px. */
        dense?: boolean;
        /** 6px gap and 14px vertical padding (إضافة كراج · عقد الكراج). */
        tight?: boolean;
    }>(),
    { dense: false, tight: false },
);
</script>

<template>
    <section
        :class="[
            'flex min-w-0 flex-col rounded-card border border-line bg-white px-4',
            tight ? 'py-[13px]' : 'py-4',
            dense ? 'gap-[5px]' : tight ? 'gap-1.5' : 'gap-[9px]',
        ]"
    >
        <div v-if="title || $slots.actions" class="flex items-center gap-3">
            <div
                :class="[
                    'flex min-w-0 flex-1 flex-col',
                    tight ? 'gap-1.5' : 'gap-[9px]',
                ]"
            >
                <h2 v-if="title" class="text-title font-extrabold text-ink">
                    {{ title }}
                </h2>
                <p
                    v-if="subtitle"
                    class="text-label font-medium text-ink-muted"
                >
                    {{ subtitle }}
                </p>
            </div>
            <slot name="actions" />
        </div>
        <slot />
    </section>
</template>
