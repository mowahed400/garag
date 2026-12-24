<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import { computed } from 'vue';
import AdminButton from '@/components/admin/AdminButton.vue';
import DataTable from '@/components/admin/DataTable.vue';
import FilterBar from '@/components/admin/FilterBar.vue';
import FilterChip from '@/components/admin/FilterChip.vue';
import FilterSearch from '@/components/admin/FilterSearch.vue';
import PageHeader from '@/components/admin/PageHeader.vue';
import SectionCard from '@/components/admin/SectionCard.vue';
import StatCard from '@/components/admin/StatCard.vue';
import StatGrid from '@/components/admin/StatGrid.vue';
import StatusBadge from '@/components/admin/StatusBadge.vue';
import { useI18n } from '@/i18n';
import { analyticsPeriod as period } from '@/mocks/analytics';
import { TODAY } from '@/mocks/common';
import {
    userStatus,
    users,
    usersKpis as kpi,
    usersPagination as page,
} from '@/mocks/users';
import { show } from '@/routes/users';

// Users (Figma 23:982) → user profile
defineOptions({ layout: { breadcrumbs: ['nav.users'] } });

const { t, tl, n, date } = useI18n();

const columns = computed(() => [
    { key: 'name', label: t('users.table.user'), emphasis: true },
    { key: 'id', label: t('users.table.account') },
    { key: 'governorate', label: t('users.table.governorate') },
    { key: 'registered', label: t('users.table.registered') },
    { key: 'source', label: t('users.table.source') },
    { key: 'status', label: t('users.table.status') },
]);

const rows = computed(() =>
    users.map((user) => ({
        id: user.id,
        name: tl(user.name),
        governorate: tl(user.governorate),
        registered: date(user.registered),
        source: tl(user.source),
        status: userStatus[user.status],
    })),
);
</script>

<template>
    <Head :title="t('nav.users')" />

    <PageHeader :title="t('nav.users')" :subtitle="t('users.subtitle')">
        <template #actions>
            <AdminButton inactive>{{ t('users.export') }}</AdminButton>
        </template>
    </PageHeader>

    <FilterBar>
        <FilterSearch :placeholder="t('users.filter.search')" />
        <FilterChip :label="t('users.filter.governorate')" dropdown />
        <FilterChip
            :label="
                t('filter.from', {
                    date: date(period.from, { day: 'numeric', month: 'long' }),
                })
            "
        />
        <FilterChip
            :label="
                t('filter.to', {
                    date: date(period.to, { day: 'numeric', month: 'long' }),
                })
            "
        />
        <FilterChip :label="t('users.filter.grouping')" dropdown />
        <FilterChip :label="t('users.filter.status')" dropdown />
    </FilterBar>

    <StatGrid>
        <StatCard
            dark
            :label="t('users.kpi.total')"
            :value="n(kpi.totalAccounts)"
            :hint="t('users.kpi.totalHint')"
        />
        <StatCard
            :label="t('users.kpi.period')"
            :value="n(kpi.registeredInPeriod)"
            :hint="t('users.kpi.periodHint')"
        />
        <StatCard
            :label="t('users.kpi.today')"
            :value="n(kpi.registeredToday)"
            :hint="date(TODAY, { day: 'numeric', month: 'long' })"
        />
        <StatCard
            :label="t('users.kpi.topGovernorate')"
            :value="tl(kpi.topGovernorate)"
            :hint="
                t('users.kpi.topGovernorateHint', {
                    count: kpi.topGovernorateSignups,
                })
            "
        />
    </StatGrid>

    <SectionCard :title="t('users.table.title')" dense>
        <DataTable
            :columns="columns"
            :rows="rows"
            row-key="id"
            :row-href="(row) => show(row.id)"
        >
            <template #cell-status="{ row }">
                <StatusBadge
                    :label="t(row.status.label)"
                    :tone="row.status.tone"
                />
            </template>
            <template #footer>
                {{
                    t('common.pagination', {
                        from: page.from,
                        to: page.to,
                        total: page.total,
                        page: page.page,
                        pages: page.pages,
                    })
                }}
            </template>
        </DataTable>
    </SectionCard>
</template>
