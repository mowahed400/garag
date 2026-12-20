<script setup lang="ts" generic="Row extends Record<string, unknown>">
import { Link } from '@inertiajs/vue3';
import type { InertiaLinkProps } from '@inertiajs/vue3';

export type DataTableColumn = {
    key: string;
    label: string;
    /** First column in the design is bold (the row's subject). */
    emphasis?: boolean;
    /** Extra classes for this column's cells, e.g. a fixed width. */
    class?: string;
    /** Force a direction for IDs, phone numbers, plates… */
    dir?: 'ltr' | 'rtl' | 'auto';
};

const props = withDefaults(
    defineProps<{
        columns: DataTableColumn[];
        rows: Row[];
        /** Makes each row a link (row click → detail screen). */
        rowHref?: (row: Row) => InertiaLinkProps['href'] | undefined;
        /** Alternate rows get the canvas background, as in the design. */
        striped?: boolean;
        rowKey?: keyof Row;
    }>(),
    { striped: true },
);

function key(row: Row, index: number): string | number {
    return props.rowKey ? String(row[props.rowKey]) : index;
}
</script>

<template>
    <div role="table" class="flex w-full flex-col gap-[5px]">
        <!-- رأس الجدول -->
        <div
            role="row"
            class="flex min-h-9 items-center gap-[9px] rounded-row bg-canvas p-2"
        >
            <div
                v-for="column in columns"
                :key="column.key"
                role="columnheader"
                :class="[
                    'min-w-0 flex-1 text-small font-medium text-ink-muted',
                    column.class,
                ]"
            >
                {{ column.label }}
            </div>
        </div>

        <component
            :is="rowHref?.(row) ? Link : 'div'"
            v-for="(row, index) in rows"
            :key="key(row, index)"
            role="row"
            :href="rowHref?.(row)"
            :class="[
                'flex min-h-[42px] items-center gap-[9px] rounded-row p-2 text-control text-ink',
                striped && index % 2 === 1 && 'bg-canvas',
                rowHref?.(row) && 'transition-colors hover:bg-brand-soft',
            ]"
        >
            <div
                v-for="column in columns"
                :key="column.key"
                role="cell"
                :dir="column.dir"
                :class="[
                    'min-w-0 flex-1 text-start',
                    column.emphasis ? 'font-bold' : 'font-medium',
                    column.class,
                ]"
            >
                <slot
                    :name="`cell-${column.key}`"
                    :row="row"
                    :value="row[column.key]"
                >
                    {{ row[column.key] }}
                </slot>
            </div>
        </component>

        <p v-if="$slots.footer" class="text-small font-medium text-ink-muted">
            <slot name="footer" />
        </p>
    </div>
</template>
