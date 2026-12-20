<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import { computed } from 'vue';
import AdminButton from '@/components/admin/AdminButton.vue';
import DataTable from '@/components/admin/DataTable.vue';
import FilterBar from '@/components/admin/FilterBar.vue';
import FilterChip from '@/components/admin/FilterChip.vue';
import PageHeader from '@/components/admin/PageHeader.vue';
import SectionCard from '@/components/admin/SectionCard.vue';
import StatCard from '@/components/admin/StatCard.vue';
import StatusBadge from '@/components/admin/StatusBadge.vue';
import { useI18n } from '@/i18n';
import { companies, companiesKpis as kpi, planLabel } from '@/mocks/companies';

// Companies & municipalities (Figma 23:1198)
defineOptions({ layout: { breadcrumbs: ['nav.companies'] } });

const { t, tl, n } = useI18n();

const columns = computed(() => [
    { key: 'name', label: t('companies.table.name'), emphasis: true },
    { key: 'type', label: t('companies.table.type') },
    { key: 'governorate', label: t('companies.table.governorate') },
    { key: 'garages', label: t('companies.table.garages') },
    { key: 'plan', label: t('companies.table.plan') },
    { key: 'status', label: t('companies.table.status') },
]);

const rows = computed(() =>
    companies.map((company) => ({
        name: tl(company.name),
        type: t(`companies.type.${company.type}`),
        governorate: tl(company.governorate),
        garages: n(company.garages),
        plan: t(planLabel[company.plan]),
        status: company.status,
    })),
);
</script>

<template>
    <Head :title="t('nav.companies')" />

    <PageHeader :title="t('nav.companies')" :subtitle="t('companies.subtitle')">
        <!-- Not designed as a screen: inactive -->
        <template #actions>
            <AdminButton inactive>{{ t('companies.add') }}</AdminButton>
        </template>
    </PageHeader>

    <FilterBar>
        <FilterChip :label="t('companies.filter.governorate')" dropdown />
        <FilterChip :label="t('companies.filter.type')" dropdown />
        <FilterChip :label="t('companies.filter.agreement')" dropdown />
    </FilterBar>

    <!-- 3 KPI cards in this frame -->
    <div class="grid gap-3 sm:grid-cols-3">
        <StatCard
            dark
            :label="t('companies.kpi.registered')"
            :value="n(kpi.registered)"
            :hint="t('companies.kpi.registeredHint', { count: kpi.active })"
        />
        <StatCard
            :label="t('companies.kpi.municipal')"
            :value="n(kpi.municipal)"
            :hint="t('companies.kpi.municipalHint')"
        />
        <StatCard
            :label="t('companies.kpi.requests')"
            :value="n(kpi.websiteRequests)"
            :hint="t('companies.kpi.requestsHint')"
        />
    </div>

    <SectionCard :title="t('companies.table.title')" dense>
        <DataTable :columns="columns" :rows="rows">
            <template #cell-status="{ row }">
                <StatusBadge
                    :label="t(row.status.label)"
                    :tone="row.status.tone"
                />
            </template>
        </DataTable>
    </SectionCard>
</template>
