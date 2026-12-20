<script setup lang="ts">
import SectionCard from '@/components/admin/SectionCard.vue';

export type DetailRow = {
    label: string;
    value: string;
    /** e.g. 'ltr' for phone numbers and e-mails. */
    dir?: 'ltr' | 'rtl';
};

defineProps<{ title: string; rows: DetailRow[] }>();
</script>

<template>
    <!-- Profile/detail card: label at the start, value at the end -->
    <SectionCard :title="title" class="flex-1">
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
                    class="min-w-0 flex-1 text-end text-body font-bold text-ink"
                >
                    <bdi :dir="row.dir">{{ row.value }}</bdi>
                </dd>
            </div>
        </dl>
        <slot />
    </SectionCard>
</template>
