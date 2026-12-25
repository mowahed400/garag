<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import type { InertiaLinkProps } from '@inertiajs/vue3';
import { computed } from 'vue';
import AdminButton from '@/components/admin/AdminButton.vue';
import BarChart from '@/components/admin/BarChart.vue';
import DataTable from '@/components/admin/DataTable.vue';
import FilterBar from '@/components/admin/FilterBar.vue';
import FilterChip from '@/components/admin/FilterChip.vue';
import PageHeader from '@/components/admin/PageHeader.vue';
import SectionCard from '@/components/admin/SectionCard.vue';
import StatCard from '@/components/admin/StatCard.vue';
import StatGrid from '@/components/admin/StatGrid.vue';
import StatusBadge from '@/components/admin/StatusBadge.vue';
import TextWithIds from '@/components/admin/TextWithIds.vue';
import { useI18n } from '@/i18n';
import { TODAY } from '@/mocks/common';
import {
    garageIncomeTrend,
    latestActivity,
    overviewKpis as kpi,
    overviewTasks as tasks,
} from '@/mocks/overview';
import { index as garages } from '@/routes/garages';
import { index as invoices } from '@/routes/invoices';
import { index as financeTransfers } from '@/routes/finance/transfers';
import { index as support } from '@/routes/support';

// Overview (Figma 23:765)
defineOptions({ layout: { breadcrumbs: ['nav.overview'] } });

const { t, tl, n, money, date } = useI18n();

type Task = {
    title: string;
    description: string;
    action: string;
    href: NonNullable<InertiaLinkProps['href']>;
    /** Card emphasis, as in the design (from neutral to highlighted). */
    variant: 'plain' | 'soft-border' | 'soft';
};

// Reading order (right to left in Arabic), most urgent first as in Figma.
const actionTasks = computed<Task[]>(() => [
    {
        title: t('overview.tasks.transfer', {
            amount: money(tasks.pendingTransfer.amount),
        }),
        description: `${tl(tasks.pendingTransfer.company)} · ${tasks.pendingTransfer.settlement}`,
        action: t('overview.tasks.transferAction'),
        href: financeTransfers(),
        variant: 'soft',
    },
    {
        title: t('overview.tasks.invoices', { count: tasks.overdueInvoices }),
        description: t('overview.tasks.invoicesDesc'),
        action: t('overview.tasks.invoicesAction'),
        href: invoices(),
        variant: 'soft-border',
    },
    {
        title: t('overview.tasks.tickets', { count: tasks.pendingTickets }),
        description: t('overview.tasks.ticketsDesc'),
        action: t('overview.tasks.ticketsAction'),
        href: support(),
        variant: 'plain',
    },
    {
        title: t('overview.tasks.approvals', { count: tasks.garageApprovals }),
        description: t('overview.tasks.approvalsDesc'),
        action: t('overview.tasks.approvalsAction'),
        href: garages(),
        variant: 'plain',
    },
]);

const activityColumns = computed(() => [
    { key: 'event', label: t('overview.activity.event'), emphasis: true },
    { key: 'source', label: t('overview.activity.source') },
    { key: 'time', label: t('overview.activity.time') },
    { key: 'status', label: t('overview.activity.status') },
]);

const activityRows = computed(() =>
    latestActivity.map((row) => ({
        event: tl(row.event),
        source: tl(row.source),
        time: date(`${TODAY}T${row.time}`, {
            hour: '2-digit',
            minute: '2-digit',
            hourCycle: 'h23',
        }),
        status: row.status,
    })),
);

const incomeBars = computed(() =>
    garageIncomeTrend.map((day) => ({
        label: date(day.date, { day: 'numeric', month: 'long' }),
        value: day.millions,
        display: n(day.millions),
    })),
);
</script>

<template>
    <Head :title="t('nav.overview')" />

    <PageHeader :title="t('nav.overview')" :subtitle="t('overview.subtitle')">
        <template #actions>
            <AdminButton inactive>{{ t('overview.export') }}</AdminButton>
        </template>
    </PageHeader>

    <!-- Tasks that need action -->
    <section
        class="flex flex-col gap-[9px] rounded-card border border-line bg-white p-3.5"
    >
        <h2 class="text-title font-extrabold text-ink">
            {{ t('overview.tasks.title') }}
        </h2>
        <p class="text-body font-medium text-ink-muted">
            {{ t('overview.tasks.subtitle', { date: date(TODAY) }) }}
        </p>
        <div class="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
            <div
                v-for="task in actionTasks"
                :key="task.action"
                :class="[
                    'flex flex-col items-start gap-[5px] rounded-control p-2.5',
                    {
                        plain: 'border border-line',
                        'soft-border': 'border border-brand-soft',
                        soft: 'bg-brand-soft',
                    }[task.variant],
                ]"
            >
                <p class="text-title font-extrabold text-ink">
                    {{ task.title }}
                </p>
                <p class="text-body font-medium text-ink-muted">
                    <TextWithIds :text="task.description" />
                </p>
                <AdminButton variant="secondary" :href="task.href">
                    {{ task.action }}
                </AdminButton>
            </div>
        </div>
    </section>

    <FilterBar>
        <FilterChip :label="t('filter.last30Days')" dropdown />
        <FilterChip :label="t('filter.allGovernorates')" dropdown />
        <FilterChip :label="t('filter.allSources')" dropdown />
    </FilterBar>

    <StatGrid>
        <StatCard
            dark
            :label="t('overview.kpi.users')"
            :value="n(kpi.registeredUsers)"
            :hint="t('overview.kpi.usersHint', { count: kpi.signupsInPeriod })"
        />
        <StatCard
            :label="t('overview.kpi.activeGarages')"
            :value="
                t('unit.ratio', {
                    value: kpi.activeGarages,
                    total: kpi.totalGarages,
                })
            "
            :hint="
                t('overview.kpi.activeGaragesHint', {
                    count: kpi.garagesInReviewOrSuspended,
                })
            "
        />
        <StatCard
            :label="t('overview.kpi.garageIncome')"
            :value="t('unit.millionIqd', { value: kpi.garageIncomeMillions })"
            :hint="t('overview.kpi.garageIncomeHint')"
        />
        <StatCard
            :label="t('overview.kpi.platformRevenue')"
            :value="
                t('unit.millionIqd', { value: kpi.platformRevenueMillions })
            "
            :hint="t('overview.kpi.platformRevenueHint')"
        />
    </StatGrid>

    <!-- Context and latest activity -->
    <div class="grid gap-3 xl:grid-cols-2">
        <SectionCard :title="t('overview.activity.title')" dense>
            <DataTable
                :columns="activityColumns"
                :rows="activityRows"
                min-width="480px"
            >
                <template #cell-status="{ row }">
                    <StatusBadge
                        :label="t(row.status.label)"
                        :tone="row.status.tone"
                    />
                </template>
            </DataTable>
        </SectionCard>

        <SectionCard
            :title="t('overview.trend.title')"
            :subtitle="t('overview.trend.subtitle')"
        >
            <BarChart :bars="incomeBars" :unit="t('overview.trend.unit')" />
        </SectionCard>
    </div>
</template>
