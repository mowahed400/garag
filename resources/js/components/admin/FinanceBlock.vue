<script setup lang="ts">
import { computed } from 'vue';
import DataTable from '@/components/admin/DataTable.vue';
import DetailCard from '@/components/admin/DetailCard.vue';
import InfoBox from '@/components/admin/InfoBox.vue';
import SectionCard from '@/components/admin/SectionCard.vue';
import StatusBadge from '@/components/admin/StatusBadge.vue';
import TextWithIds from '@/components/admin/TextWithIds.vue';
import { useFinanceFormat } from '@/composables/useFinanceFormat';
import { useI18n } from '@/i18n';
import type { FinanceBlock } from '@/types/finance';

const props = withDefaults(
    defineProps<{
        block: FinanceBlock;
        /** The two areas use slightly different text sizes in Figma. */
        area?: 'finance' | 'operations';
    }>(),
    { area: 'finance' },
);
const { t } = useI18n();
const { format } = useFinanceFormat();
const columns = computed(() =>
    props.block.kind === 'table'
        ? props.block.columns.map((label, index) => ({
              key: String(index),
              label: t(label),
              emphasis: index === 0,
          }))
        : [],
);
const rows = computed(() =>
    props.block.kind === 'table'
        ? props.block.rows.map((row, index) => ({ ...row, id: index }))
        : [],
);
</script>

<template>
    <div
        v-if="block.kind === 'group'"
        class="grid items-start gap-3 xl:grid-cols-2"
    >
        <FinanceBlock
            v-for="(child, index) in block.blocks"
            :key="index"
            :block="child"
            :area="area"
        />
    </div>
    <SectionCard
        v-else-if="block.kind === 'table'"
        :title="t(block.title)"
        :subtitle="block.subtitle ? t(block.subtitle) : undefined"
    >
        <DataTable
            :columns="columns"
            :rows="rows"
            row-key="id"
            :min-width="block.minWidth"
            :row-href="(row) => row.href"
        >
            <template
                v-for="(column, index) in columns"
                :key="column.key"
                #[`cell-${column.key}`]="{ row }"
            >
                <StatusBadge
                    v-if="row.cells[index].tone"
                    :label="format(row.cells[index].value)"
                    :tone="row.cells[index].tone"
                />
                <TextWithIds v-else :text="format(row.cells[index].value)" />
            </template>
        </DataTable>
    </SectionCard>
    <DetailCard
        v-else-if="block.kind === 'details'"
        :title="t(block.title)"
        :rows="
            block.rows.map((row) => ({
                label: t(row.label),
                value: format(row.value),
            }))
        "
        :value-style="area === 'finance' ? 'strong' : 'bold'"
    />
    <InfoBox
        v-else-if="block.kind === 'info'"
        :title="t(block.title)"
        :body="t(block.body)"
        :small="area === 'operations'"
    />
    <p
        v-else-if="block.kind === 'caption'"
        class="text-body font-medium text-ink-muted"
    >
        {{ t(block.text) }}
    </p>
    <div v-else-if="block.kind === 'flow'" class="grid gap-3 lg:grid-cols-3">
        <div
            v-for="card in block.cards"
            :key="card.label"
            class="flex min-w-0 flex-col gap-[7px] rounded-info bg-brand-soft p-3.5"
        >
            <h2 class="text-title font-extrabold text-ink">
                {{ t(card.label) }}
            </h2>
            <p class="text-control font-bold text-ink">
                {{ format(card.value) }}
            </p>
            <p class="text-body text-ink-muted">{{ t(card.hint) }}</p>
        </div>
    </div>
</template>
