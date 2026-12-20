<script setup lang="ts" generic="Row extends Record<string, unknown>">
import { Link } from '@inertiajs/vue3';
import TextWithIds from '@/components/admin/TextWithIds.vue';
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
        /** Below this width the table scrolls horizontally (responsive). */
        minWidth?: string;
        /** 44px header with 16px labels and 8px row gaps (team tabs). */
        largeHeader?: boolean;
        /** 36px rows, a 32px header and 4px gaps (weekly hours). */
        compact?: boolean;
        /** 48px rows, a 34px header and 7px gaps (fuel station directory). */
        roomy?: boolean;
    }>(),
    {
        striped: true,
        minWidth: '640px',
        largeHeader: false,
        compact: false,
        roomy: false,
    },
);

function key(row: Row, index: number): string | number {
    return props.rowKey ? String(row[props.rowKey]) : index;
}
</script>

<template>
    <div class="flex w-full flex-col gap-[5px]">
        <div class="-mx-1 overflow-x-auto px-1">
            <div
                role="table"
                :class="[
                    'flex w-full flex-col',
                    largeHeader
                        ? 'gap-2'
                        : roomy
                          ? 'gap-[7px]'
                          : compact
                            ? 'gap-1'
                            : 'gap-[5px]',
                ]"
                :style="{ minWidth }"
            >
                <!-- Table header -->
                <div
                    role="row"
                    :class="[
                        'flex items-center gap-[9px] rounded-row bg-canvas px-2',
                        largeHeader
                            ? 'min-h-11 py-2'
                            : compact
                              ? 'min-h-8 py-1.5'
                              : roomy
                                ? 'min-h-[34px] py-2'
                                : 'min-h-9 py-2',
                    ]"
                >
                    <div
                        v-for="column in columns"
                        :key="column.key"
                        role="columnheader"
                        :class="[
                            'min-w-0 flex-1 font-medium text-ink-muted',
                            largeHeader ? 'text-body' : 'text-small',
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
                        'flex items-center gap-[9px] rounded-row px-2 text-control text-ink',
                        compact
                            ? 'min-h-9 py-1'
                            : roomy
                              ? 'min-h-12 py-2'
                              : 'min-h-[42px] py-2',
                        striped && index % 2 === 1 && 'bg-canvas',
                        rowHref?.(row) &&
                            'transition-colors hover:bg-brand-soft',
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
                            <TextWithIds
                                :text="String(row[column.key] ?? '')"
                            />
                        </slot>
                    </div>
                </component>
            </div>
        </div>

        <p v-if="$slots.footer" class="text-small font-medium text-ink-muted">
            <slot name="footer" />
        </p>
    </div>
</template>
