<script setup lang="ts">
import SectionCard from '@/components/admin/SectionCard.vue';

export type DetailRow = {
    label: string;
    value: string;
    /** e.g. 'ltr' for phone numbers and e-mails. */
    dir?: 'ltr' | 'rtl';
    /** 'danger' for negative values such as "لا" in equipment lists. */
    tone?: 'danger';
};

withDefaults(
    defineProps<{
        title?: string;
        rows: DetailRow[];
        /** Garage profiles use regular-weight values; user profiles bold. */
        plain?: boolean;
        /** Render without its own card (inside another card). */
        bare?: boolean;
    }>(),
    { plain: false, bare: false },
);
</script>

<template>
    <!-- Profile/detail card: label at the start, value at the end -->
    <component
        :is="bare ? 'div' : SectionCard"
        :title="bare ? undefined : title"
        :class="bare ? 'flex flex-col gap-[9px]' : 'flex-1'"
    >
        <h3 v-if="bare && title" class="text-title font-extrabold text-ink">
            {{ title }}
        </h3>
        <dl class="flex flex-col gap-[9px]">
            <div
                v-for="row in rows"
                :key="row.label"
                class="flex items-center gap-3"
            >
                <dt
                    class="min-w-0 flex-1 text-control font-medium text-ink-muted"
                >
                    {{ row.label }}
                </dt>
                <dd
                    :class="[
                        'min-w-0 flex-1 text-end',
                        plain
                            ? 'text-control font-medium'
                            : 'text-body font-bold',
                        row.tone === 'danger' ? 'text-danger' : 'text-ink',
                    ]"
                >
                    <bdi :dir="row.dir">{{ row.value }}</bdi>
                </dd>
            </div>
        </dl>
        <slot />
    </component>
</template>
