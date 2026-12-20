<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import { computed } from 'vue';
import AdminButton from '@/components/admin/AdminButton.vue';
import DataTable from '@/components/admin/DataTable.vue';
import FilterBar from '@/components/admin/FilterBar.vue';
import FilterChip from '@/components/admin/FilterChip.vue';
import FilterSearch from '@/components/admin/FilterSearch.vue';
import InfoBox from '@/components/admin/InfoBox.vue';
import PageHeader from '@/components/admin/PageHeader.vue';
import SectionCard from '@/components/admin/SectionCard.vue';
import StatCard from '@/components/admin/StatCard.vue';
import StatGrid from '@/components/admin/StatGrid.vue';
import StatusBadge from '@/components/admin/StatusBadge.vue';
import TabNav from '@/components/admin/TabNav.vue';
import { useI18n } from '@/i18n';
import { teamKpis as kpi, teamMembers, teamStatus } from '@/mocks/team';
import { index, show, staff, supervisors } from '@/routes/team';

/**
 * Team & supervisors: all team (23:1630), garage staff (25:2545),
 * supervisors (25:2786). One page, one route per tab; rows open the team member profile.
 */
const props = defineProps<{ tab: 'all' | 'staff' | 'supervisors' }>();

defineOptions({ layout: { breadcrumbs: ['nav.team'] } });

const { t, tl, n, time } = useI18n();

const tabs = computed(() => [
    { label: t('team.tab.all'), href: index() },
    { label: t('team.tab.staff'), href: staff() },
    { label: t('team.tab.supervisors'), href: supervisors() },
]);

const members = computed(() =>
    teamMembers.filter(
        (member) =>
            props.tab === 'all' ||
            (props.tab === 'staff') === (member.kind === 'staff'),
    ),
);

const rows = computed(() =>
    members.value.map((member) => ({
        id: member.id,
        name: tl(member.name),
        role: t(member.role),
        place: tl(member.place),
        shift: `${time(member.shift[0])}–${time(member.shift[1])}`,
        status: teamStatus[member.status],
    })),
);

// The three tables differ in headings and columns (Figma).
const columns = computed(() => {
    const name = {
        key: 'name',
        label: t('team.col.name'),
        emphasis: props.tab === 'all',
    };
    const shift = { key: 'shift', label: t('team.col.shift') };
    const status = { key: 'status', label: t('team.col.status') };

    if (props.tab === 'supervisors') {
        return [
            name,
            { key: 'id', label: t('team.col.id') },
            { key: 'place', label: t('team.col.route') },
            shift,
            status,
        ];
    }

    return [
        name,
        {
            key: 'id',
            label: t(
                props.tab === 'all' ? 'team.col.employeeNo' : 'team.col.id',
            ),
        },
        { key: 'role', label: t('team.col.role') },
        {
            key: 'place',
            label: t(
                props.tab === 'all' ? 'team.col.place' : 'team.col.garage',
            ),
        },
        shift,
        status,
    ];
});

const tableTitle = computed(
    () =>
        ({
            all: t('team.table.title'),
            staff: t('team.staff.table'),
            supervisors: t('team.sup.table'),
        })[props.tab],
);
</script>

<template>
    <Head :title="t('nav.team')" />

    <PageHeader :title="t('nav.team')" :subtitle="t('team.subtitle')">
        <!-- Add member: not designed as a screen -->
        <template #actions>
            <AdminButton inactive>{{ t('team.add') }}</AdminButton>
        </template>
    </PageHeader>

    <FilterBar>
        <FilterSearch :placeholder="t('team.filter.search')" />
        <FilterChip :label="t('team.filter.garages')" dropdown />
        <FilterChip :label="t('team.filter.governorate')" dropdown />
        <FilterChip :label="t('team.filter.status')" dropdown />
    </FilterBar>

    <TabNav :items="tabs" :label="t('nav.team')" />

    <!-- KPIs -->
    <StatGrid v-if="tab === 'all'" :columns="3">
        <StatCard
            dark
            :label="t('team.kpi.staff')"
            :value="n(kpi.staff)"
            :hint="t('team.kpi.acrossGarages', { count: kpi.garages })"
        />
        <StatCard
            :label="t('team.kpi.supervisors')"
            :value="n(kpi.supervisors)"
            :hint="t('team.kpi.roadsAndGarages')"
        />
        <StatCard
            :label="t('team.kpi.onShift')"
            :value="n(kpi.onShift)"
            :hint="t('team.kpi.now')"
        />
    </StatGrid>

    <!-- Tab summary cards -->
    <div v-else class="grid gap-3 lg:grid-cols-2">
        <template v-if="tab === 'staff'">
            <StatCard
                soft
                large
                :label="t('team.staff.title')"
                :value="t('team.staff.value', { count: kpi.staff })"
                :hint="t('team.kpi.acrossGarages', { count: kpi.garages })"
            />
            <StatCard
                large
                :label="t('team.staff.roles')"
                :value="t('team.staff.rolesValue')"
                :hint="t('team.staff.rolesHint')"
            />
        </template>
        <template v-else>
            <StatCard
                soft
                large
                :label="t('team.sup.title')"
                :value="t('team.sup.value', { count: kpi.supervisors })"
                :hint="t('team.kpi.roadsAndGarages')"
            />
            <StatCard
                large
                :label="t('team.sup.scope')"
                :value="t('team.sup.scopeValue')"
                :hint="t('team.sup.scopeHint')"
            />
        </template>
    </div>

    <SectionCard :title="tableTitle" :dense="tab === 'all'">
        <DataTable
            :columns="columns"
            :rows="rows"
            row-key="id"
            min-width="760px"
            :large-header="tab !== 'all'"
            :row-href="(row) => show(row.id)"
        >
            <template #cell-status="{ row }">
                <StatusBadge
                    :label="t(row.status.label)"
                    :tone="row.status.tone"
                />
            </template>
        </DataTable>
    </SectionCard>

    <InfoBox
        v-if="tab === 'supervisors'"
        :title="t('team.sup.profile')"
        :body="t('team.sup.profileBody')"
    />
</template>
