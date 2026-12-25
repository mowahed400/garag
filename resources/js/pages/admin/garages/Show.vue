<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import { computed } from 'vue';
import AdminButton from '@/components/admin/AdminButton.vue';
import BarChart from '@/components/admin/BarChart.vue';
import BranchesCard from '@/components/admin/BranchesCard.vue';
import DataTable from '@/components/admin/DataTable.vue';
import DetailCard from '@/components/admin/DetailCard.vue';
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
import WeekHoursCard from '@/components/admin/WeekHoursCard.vue';
import { useI18n } from '@/i18n';
import { TODAY } from '@/mocks/common';
import { planLabel } from '@/mocks/companies';
import { garageStatus, mansour as garage } from '@/mocks/garages';
import type { ParkingSession } from '@/mocks/garages';
import {
    billing,
    create,
    income,
    show,
    staff,
    vehicles,
} from '@/routes/garages';
import { history } from '@/routes/garages/vehicles';

/**
 * Garage details (Figma 23:1414) with route-based tabs:
 * Overview 23:1414 · Income 25:1179 · Vehicles 37:2702 (+ previous vehicles
 * 25:1448) · Staff & supervisors 25:1702 · Subscription & invoices 25:1940.
 */
type Tab =
    | 'overview'
    | 'income'
    | 'vehicles'
    | 'vehicles-history'
    | 'staff'
    | 'billing';

const props = defineProps<{ garage: string; tab: Tab }>();

defineOptions({ layout: { breadcrumbs: ['garage.details'] } });

const { t, tl, n, money, date } = useI18n();

const slug = computed(() => props.garage);

function time(hhmm: string): string {
    return date(`${TODAY}T${hhmm}`, {
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23',
    });
}
const range = (from: string, to: string) => `${time(from)}–${time(to)}`;
const openHours = computed(() =>
    garage.hours[0] ? range(...garage.hours[0]) : '',
);

const tabs = computed(() => [
    { label: t('garage.tab.overview'), href: show(slug.value) },
    { label: t('garage.tab.income'), href: income(slug.value) },
    {
        label: t('garage.tab.vehicles'),
        href: vehicles(slug.value),
        active: props.tab === 'vehicles' || props.tab === 'vehicles-history',
    },
    { label: t('garage.tab.staff'), href: staff(slug.value) },
    { label: t('garage.tab.billing'), href: billing(slug.value) },
]);

const vehicleScope = computed(() => [
    { label: t('garage.vehicles.current'), href: vehicles(slug.value) },
    { label: t('garage.vehicles.previous'), href: history(slug.value) },
]);

// Overview
const profileRows = computed(() => [
    {
        label: t('garage.profile.status'),
        value: t(garageStatus[garage.profile.status].label),
    },
    {
        label: t('garage.profile.capacity'),
        value: t('garage.spots', { count: garage.profile.capacity }),
    },
    {
        label: t('garage.profile.inside'),
        value: t('garage.vehiclesCount', { count: garage.profile.inside }),
    },
    {
        label: t('garage.profile.available'),
        value: t('garage.spots', { count: garage.profile.available }),
    },
    {
        label: t('garage.profile.floors'),
        value: t('garage.floors.many', { count: garage.profile.floors }),
    },
    { label: t('garage.profile.manager'), value: tl(garage.profile.manager) },
]);

// Income
const incomeBars = computed(() =>
    garage.incomeTrend.map((day) => ({
        label: date(day.date, { day: 'numeric', month: 'long' }),
        value: day.thousands,
        display: n(day.thousands),
    })),
);
const sourceRows = computed(() => [
    {
        label: t('garage.income.parkingCollected'),
        value: money(garage.todayIncome),
    },
    {
        label: t('garage.income.subscriptionFees'),
        value: t('garage.income.subscriptionWhere'),
    },
    { label: t('garage.income.fines'), value: t('garage.income.finesWhere') },
]);
const movementColumns = computed(() => [
    { key: 'booking', label: t('garage.col.booking') },
    { key: 'time', label: t('garage.col.time') },
    { key: 'amount', label: t('garage.col.amount') },
    { key: 'status', label: t('garage.col.settlement') },
]);
const movementRows = computed(() =>
    garage.movements.map((row) => ({
        booking: row.booking,
        time: `${date(row.time, { day: 'numeric', month: 'long' })} · ${time(row.time.slice(11))}`,
        amount: money(row.amount),
        status: row.status,
    })),
);

// Vehicles (current + previous share one table layout)
const sessionColumns = computed(() => [
    { key: 'plate', label: t('garage.col.plate') },
    { key: 'booking', label: t('garage.col.booking') },
    { key: 'entry', label: t('garage.col.entry') },
    { key: 'exit', label: t('garage.col.exit') },
    { key: 'fee', label: t('garage.col.fee') },
    { key: 'method', label: t('garage.col.method') },
    { key: 'commission', label: t('garage.col.commission') },
    { key: 'status', label: t('garage.col.paymentStatus') },
]);
const dash = computed(() => t('common.dash'));
function sessionRows(list: ParkingSession[]) {
    return list.map((row) => ({
        plate: tl(row.plate),
        booking: row.booking ?? dash.value,
        entry: time(row.entry),
        exit: row.exit ? time(row.exit) : dash.value,
        fee: money(row.fee),
        method: row.method ? t(row.method) : dash.value,
        commission: row.commission
            ? t('garage.commission', {
                  amount: money(row.commission.amount),
                  rate: row.commission.rate,
              })
            : dash.value,
        status: row.status,
    }));
}
const currentRows = computed(() => sessionRows(garage.currentVehicles));
const previousRows = computed(() => sessionRows(garage.previousVehicles));

// Staff & supervisors
const teamColumns = computed(() => [
    { key: 'name', label: t('garage.staff.name') },
    { key: 'id', label: t('garage.staff.id') },
    { key: 'role', label: t('garage.staff.role') },
    { key: 'shift', label: t('garage.staff.shift') },
    { key: 'status', label: t('garage.staff.status') },
]);
const teamRows = computed(() =>
    garage.team.map((member) => ({
        name: tl(member.name),
        id: member.id,
        role: t(member.role),
        shift: range(member.shift[0], member.shift[1]),
        status: member.status,
    })),
);

// Subscription & invoices
const subscriptionRows = computed(() => [
    {
        label: t('garage.billing.plan'),
        value: t(planLabel[garage.subscription.plan]),
    },
    { label: t('garage.billing.status'), value: t('status.active') },
    {
        label: t('garage.billing.renewal'),
        value: date(garage.subscription.renewal),
    },
    { label: t('garage.billing.cycle'), value: t('garage.billing.monthly') },
]);
const termsRows = computed(() => [
    {
        label: t('garage.billing.cap'),
        value: t('garage.billing.capValue', { count: garage.subscription.cap }),
    },
    {
        label: t('garage.billing.fee'),
        value: money(garage.subscription.monthlyFee),
    },
    {
        label: t('garage.billing.commission'),
        value: t('unit.percent', { value: garage.subscription.commissionRate }),
    },
]);
const invoiceColumns = computed(() => [
    { key: 'ref', label: t('garage.billing.ref') },
    { key: 'item', label: t('garage.billing.item') },
    { key: 'due', label: t('garage.billing.due') },
    { key: 'amount', label: t('garage.billing.amount') },
    { key: 'status', label: t('garage.billing.invStatus') },
]);
const invoiceRows = computed(() =>
    garage.invoices.map((invoice) => ({
        ref: invoice.ref,
        item: t('garage.billing.proMonthly'),
        due: date(invoice.due),
        amount: money(invoice.amount),
        status: invoice.status,
    })),
);
</script>

<template>
    <Head :title="tl(garage.name)" />

    <PageHeader
        :title="tl(garage.name)"
        :subtitle="`${garage.id} · ${tl(garage.owner)} · ${tl(garage.address)}`"
    >
        <!-- Edit garage: the Add garage wizard, prefilled -->
        <template #actions>
            <AdminButton :href="create({ query: { garage: 'mansour' } })">
                {{ t('garage.edit') }}
            </AdminButton>
        </template>
    </PageHeader>

    <TabNav :items="tabs" :label="t('garage.details')" />

    <!-- Overview -->
    <template v-if="tab === 'overview'">
        <StatGrid>
            <StatCard
                dark
                :label="t('garage.kpi.todayIncome')"
                :value="money(garage.todayIncome)"
                :hint="t('garage.kpi.todayIncomeHint')"
            />
            <StatCard
                :label="t('garage.kpi.occupancy')"
                :value="t('unit.percent', { value: garage.occupancyPercent })"
                :hint="
                    t('garage.kpi.occupancyHint', {
                        free: garage.available,
                        total: garage.capacity,
                    })
                "
            />
            <StatCard
                :label="t('garage.kpi.team')"
                :value="t('garage.kpi.teamValue', { count: garage.staff })"
                :hint="t('garage.kpi.teamHint')"
            />
            <StatCard
                :label="t('garage.kpi.status')"
                :value="t('garages.status.open')"
                :hint="openHours"
            />
        </StatGrid>

        <!-- Garage photo and details -->
        <div class="grid items-start gap-3 lg:grid-cols-2">
            <SectionCard
                :title="t('garage.photo')"
                :subtitle="t('garage.photoCaption')"
                large-subtitle
            >
                <img
                    :src="garage.photo"
                    :alt="tl(garage.name)"
                    class="h-40 w-full rounded-chip object-cover"
                />
            </SectionCard>
            <DetailCard
                :title="t('garage.profile')"
                :rows="profileRows"
                value-style="plain"
            />
        </div>

        <WeekHoursCard :hours="garage.hours" note="garage.hoursWeek" />
        <BranchesCard :owner="garage.owner" :branches="garage.branches" />
    </template>

    <!-- Income -->
    <template v-else-if="tab === 'income'">
        <FilterBar>
            <FilterChip :label="t('garage.filter.periodToday')" dropdown />
            <FilterChip
                :label="t('garage.filter.garage', { name: tl(garage.name) })"
                dropdown
            />
            <FilterChip :label="t('garage.filter.paymentAll')" dropdown />
        </FilterBar>

        <div class="grid gap-3 sm:grid-cols-3">
            <StatCard
                soft
                large
                :label="t('garage.income.parkingToday')"
                :value="money(garage.todayIncome)"
                :hint="tl(garage.name)"
            >
                <p class="text-body font-medium text-success">
                    {{
                        t('garage.income.estCommission', {
                            rate: garage.subscription.commissionRate,
                            amount: money(
                                (garage.todayIncome *
                                    garage.subscription.commissionRate) /
                                    100,
                            ),
                        })
                    }}
                </p>
            </StatCard>
            <StatCard
                large
                :label="t('garage.income.period')"
                :value="date(TODAY)"
                :hint="t('garage.income.localTime')"
            />
            <StatCard
                large
                :label="t('garage.income.scope')"
                :value="t('garage.income.oneGarage')"
                :hint="t('garage.income.noSubscription')"
            />
        </div>

        <div class="grid items-start gap-3 lg:grid-cols-2">
            <SectionCard
                :title="t('garage.income.daily')"
                :subtitle="t('garage.income.last7')"
            >
                <BarChart
                    :bars="incomeBars"
                    :max-height="114"
                    :unit="t('garage.income.unit')"
                />
            </SectionCard>
            <DetailCard
                :title="t('garage.income.sources')"
                :rows="sourceRows"
                value-style="plain"
            />
        </div>

        <SectionCard :title="t('garage.income.movements')" dense>
            <DataTable
                large-header
                :columns="movementColumns"
                :rows="movementRows"
            >
                <template #cell-status="{ row }">
                    <StatusBadge
                        :label="t(row.status.label)"
                        :tone="row.status.tone"
                    />
                </template>
            </DataTable>
        </SectionCard>
    </template>

    <!-- Vehicles: currently parked / previous vehicles -->
    <template v-else-if="tab === 'vehicles' || tab === 'vehicles-history'">
        <TabNav :items="vehicleScope" :label="t('garage.tab.vehicles')" />

        <FilterBar>
            <FilterSearch :placeholder="t('garage.vehicles.search')" icon />
            <FilterChip :label="t('garage.filter.paymentAll')" dropdown />
            <FilterChip :label="t('garage.filter.periodToday')" dropdown />
        </FilterBar>

        <div v-if="tab === 'vehicles'" class="grid gap-3 sm:grid-cols-3">
            <StatCard
                soft
                large
                :label="t('garage.vehicles.inside')"
                :value="t('garage.vehiclesCount', { count: garage.inside })"
                :hint="
                    t('garage.vehicles.insideHint', { total: garage.capacity })
                "
            />
            <StatCard
                large
                :label="t('garage.vehicles.available')"
                :value="t('garage.spots', { count: garage.available })"
                :hint="t('garage.vehicles.availableHint')"
            />
            <StatCard
                large
                :label="t('garage.vehicles.occupancy')"
                :value="t('unit.percent', { value: garage.occupancyPercent })"
                :hint="t('garage.vehicles.occupancyHint')"
            />
        </div>
        <div v-else class="grid gap-3 sm:grid-cols-3">
            <StatCard
                soft
                large
                :label="t('garage.vehicles.previousCount')"
                :value="
                    t('garage.vehicles.sessions', {
                        count: garage.previousSample.sessions,
                    })
                "
                :hint="t('garage.vehicles.sessionsHint')"
            />
            <StatCard
                large
                :label="t('garage.vehicles.feesSample')"
                :value="money(garage.previousSample.fees)"
                :hint="t('garage.vehicles.feesSampleHint')"
            />
            <StatCard
                large
                :label="t('garage.vehicles.commissionSample')"
                :value="money(garage.previousSample.commission)"
                :hint="t('garage.vehicles.commissionSampleHint')"
            />
        </div>

        <SectionCard
            :title="
                tab === 'vehicles'
                    ? t('garage.vehicles.currentTitle')
                    : t('garage.vehicles.previousTitle')
            "
            :subtitle="
                t(
                    tab === 'vehicles'
                        ? 'garage.vehicles.currentNote'
                        : 'garage.vehicles.previousNote',
                    { date: date(TODAY) },
                )
            "
            large-subtitle
            dense
        >
            <DataTable
                large-header
                :columns="sessionColumns"
                :rows="tab === 'vehicles' ? currentRows : previousRows"
                min-width="980px"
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
            compact
            :title="t('garage.commissionHow')"
            :body="
                tab === 'vehicles'
                    ? t('garage.commissionHowCurrent')
                    : t('garage.commissionHowPrevious')
            "
        />
    </template>

    <!-- Staff & supervisors -->
    <template v-else-if="tab === 'staff'">
        <FilterBar>
            <FilterChip :label="t('garage.staff.roleAll')" dropdown />
            <FilterChip :label="t('garage.staff.shiftAll')" dropdown />
            <FilterChip :label="t('garage.staff.statusAll')" dropdown />
        </FilterBar>
        <div class="grid gap-3 sm:grid-cols-2">
            <StatCard
                soft
                large
                :label="t('garage.staff.staff')"
                :value="t('garage.kpi.teamValue', { count: garage.staff })"
                :hint="t('garage.staff.staffHint')"
            />
            <StatCard
                large
                :label="t('garage.staff.supervisors')"
                :value="t('garage.staff.supervisorsValue')"
                :hint="t('garage.staff.supervisorsHint')"
            />
        </div>
        <SectionCard :title="t('garage.staff.assignments')" dense>
            <DataTable large-header :columns="teamColumns" :rows="teamRows">
                <template #cell-status="{ row }">
                    <StatusBadge
                        :label="t(row.status.label)"
                        :tone="row.status.tone"
                    />
                </template>
            </DataTable>
        </SectionCard>
    </template>

    <!-- Subscription & invoices -->
    <template v-else-if="tab === 'billing'">
        <div class="grid items-start gap-3 lg:grid-cols-2">
            <DetailCard
                :title="t('garage.billing.terms')"
                :rows="termsRows"
                value-style="plain"
            />
            <DetailCard
                :title="t('garage.billing.current')"
                :rows="subscriptionRows"
                value-style="plain"
            />
        </div>
        <SectionCard :title="t('garage.billing.invoices')" dense>
            <DataTable
                large-header
                :columns="invoiceColumns"
                :rows="invoiceRows"
                :row-href="
                    (row) =>
                        row.ref === 'INV-02541'
                            ? '/invoices/INV-02541'
                            : undefined
                "
            >
                <template #cell-status="{ row }">
                    <StatusBadge
                        :label="t(row.status.label)"
                        :tone="row.status.tone"
                    />
                </template>
            </DataTable>
        </SectionCard>
    </template>
</template>
