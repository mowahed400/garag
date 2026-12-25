<script setup lang="ts">
import SectionCard from '@/components/admin/SectionCard.vue';

export type DetailRow = {
    label: string;
    value: string;
    /** e.g. 'ltr' for phone numbers and e-mails. */
    dir?: 'ltr' | 'rtl';
    /** 'danger' for negative values such as "No" in equipment lists. */
    tone?: 'danger';
};

withDefaults(
    defineProps<{
        title?: string;
        rows: DetailRow[];
        /**
         * Value text: 16px bold with 15px labels (user profiles, invoices);
         * the others have 16px labels: 15px bold (finance,
         * fuel stations), 15px medium (garages), 13px medium (transfer flow).
         */
        valueStyle?: 'bold' | 'strong' | 'plain' | 'small';
        /** Render without its own card (inside another card). */
        bare?: boolean;
    }>(),
    { valueStyle: 'bold', bare: false },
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
                    :class="[
                        'min-w-0 flex-1 font-medium text-ink-muted',
                        valueStyle === 'bold' ? 'text-control' : 'text-body',
                    ]"
                >
                    {{ row.label }}
                </dt>
                <dd
                    :class="[
                        'min-w-0 flex-1 text-end',
                        {
                            bold: 'text-body font-bold',
                            strong: 'text-control font-bold',
                            plain: 'text-control font-medium',
                            small: 'text-small font-medium',
                        }[valueStyle],
                        row.tone === 'danger'
                            ? 'text-danger'
                            : valueStyle === 'small'
                              ? 'text-ink-muted'
                              : 'text-ink',
                    ]"
                >
                    <bdi :dir="row.dir">{{ row.value }}</bdi>
                </dd>
            </div>
        </dl>
        <slot />
    </component>
</template>
