<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import { computed } from 'vue';
import AdminButton from '@/components/admin/AdminButton.vue';
import DataTable from '@/components/admin/DataTable.vue';
import DetailCard from '@/components/admin/DetailCard.vue';
import EmptyPlaceholder from '@/components/admin/EmptyPlaceholder.vue';
import FilterBar from '@/components/admin/FilterBar.vue';
import FilterChip from '@/components/admin/FilterChip.vue';
import InfoBox from '@/components/admin/InfoBox.vue';
import PageHeader from '@/components/admin/PageHeader.vue';
import SectionCard from '@/components/admin/SectionCard.vue';
import StatusBadge from '@/components/admin/StatusBadge.vue';
import TabNav from '@/components/admin/TabNav.vue';
import { useI18n } from '@/i18n';
import { userProfiles, users } from '@/mocks/users';
import {
    bookings,
    fines,
    payments,
    show,
    subscriptions,
    vehicles,
} from '@/routes/users';

/**
 * User profile (Figma 23:1090) with route-based tabs:
 * Activity 23:1090 · Vehicles 23:5700 · Bookings 23:5888 · Fines 23:6083 ·
 * Subscriptions 23:6305 · Payments 23:6494.
 */
type Tab =
    | 'activity'
    | 'vehicles'
    | 'bookings'
    | 'fines'
    | 'subscriptions'
    | 'payments';

const props = defineProps<{ userId: string; tab: Tab }>();

defineOptions({ layout: { breadcrumbs: ['users.profile'] } });

const { t, tl, money, date } = useI18n();

const user = computed(() => users.find((row) => row.id === props.userId));
const profile = computed(() => userProfiles[props.userId]);

const tabs = computed(() => [
    { label: t('users.tab.activity'), href: show(props.userId) },
    { label: t('users.tab.vehicles'), href: vehicles(props.userId) },
    { label: t('users.tab.bookings'), href: bookings(props.userId) },
    { label: t('users.tab.fines'), href: fines(props.userId) },
    { label: t('users.tab.subscriptions'), href: subscriptions(props.userId) },
    { label: t('users.tab.payments'), href: payments(props.userId) },
]);

/** "24 May · 10:32" in Arabic month names and digits, optionally with the year. */
function dateTime(iso: string, withYear = false): string {
    const day = date(iso, {
        day: 'numeric',
        month: 'long',
        ...(withYear ? { year: 'numeric' } : {}),
    });
    const time = date(iso, {
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23',
    });

    return `${day} · ${time}`;
}

const accountRows = computed(() =>
    user.value && profile.value
        ? [
              {
                  label: t('users.profile.phone'),
                  value: profile.value.phone,
                  dir: 'ltr' as const,
              },
              {
                  label: t('users.profile.email'),
                  value: profile.value.email,
                  dir: 'ltr' as const,
              },
              {
                  label: t('users.profile.registered'),
                  value: date(user.value.registered),
              },
              {
                  label: t('users.profile.status'),
                  value: t('users.profile.statusActiveVerified'),
              },
          ]
        : [],
);

const usageRows = computed(() => {
    const usage = profile.value?.usage;

    return usage
        ? [
              {
                  label: t('users.profile.garagesUsed'),
                  value: t('users.profile.garagesUsedValue', {
                      count: usage.garages,
                  }),
              },
              {
                  label: t('users.profile.sessions'),
                  value: t('users.profile.sessionsValue', {
                      count: usage.sessions,
                  }),
              },
              {
                  label: t('users.profile.vehicles'),
                  value: t('users.profile.vehiclesValue'),
              },
              {
                  label: t('users.profile.fines'),
                  value: t('users.profile.finesValue', {
                      count: usage.openFines,
                      amount: money(usage.openFinesAmount),
                  }),
              },
          ]
        : [];
});

const vehicleColumns = computed(() => [
    { key: 'plate', label: t('users.vehicles.plate'), emphasis: true },
    { key: 'model', label: t('users.vehicles.vehicle') },
    { key: 'lastGarage', label: t('users.vehicles.lastGarage') },
    { key: 'lastUsed', label: t('users.vehicles.lastUsed') },
    { key: 'status', label: t('users.vehicles.status') },
]);
const vehicleRows = computed(() =>
    (profile.value?.vehicles ?? []).map((vehicle) => ({
        plate: tl(vehicle.plate),
        model: tl(vehicle.model),
        lastGarage: tl(vehicle.lastGarage),
        lastUsed: dateTime(vehicle.lastUsed),
        status: vehicle.status,
    })),
);

const bookingColumns = computed(() => [
    { key: 'id', label: t('users.bookings.booking'), emphasis: true },
    { key: 'garage', label: t('users.bookings.garage') },
    { key: 'amount', label: t('users.bookings.amount') },
    { key: 'status', label: t('users.bookings.status') },
]);
const bookingRows = computed(() =>
    (profile.value?.bookings ?? []).map((booking) => ({
        id: booking.id,
        garage: tl(booking.garage),
        amount: money(booking.amount),
        status: booking.status,
    })),
);

const fineColumns = computed(() => [
    { key: 'id', label: t('users.fines.number'), emphasis: true },
    { key: 'plate', label: t('users.fines.plate') },
    { key: 'location', label: t('users.fines.location') },
    { key: 'issued', label: t('users.fines.issued') },
    { key: 'amount', label: t('users.fines.amount') },
    { key: 'status', label: t('users.fines.payment') },
]);
const fineRows = computed(() =>
    (profile.value?.fines ?? []).map((fine) => ({
        id: fine.id,
        plate: tl(fine.plate),
        location: tl(fine.location),
        issued: dateTime(fine.issued, true),
        amount: money(fine.amount),
        status: fine.status,
    })),
);

const paymentColumns = computed(() => [
    { key: 'reference', label: t('users.payments.reference'), emphasis: true },
    { key: 'type', label: t('users.payments.type') },
    { key: 'booking', label: t('users.payments.booking') },
    { key: 'amount', label: t('users.payments.amount') },
    { key: 'status', label: t('users.payments.status') },
]);
const paymentRows = computed(() =>
    (profile.value?.payments ?? []).map((payment) => ({
        reference: payment.reference,
        type: t('users.payments.parkingFee', { garage: tl(payment.garage) }),
        booking: payment.booking,
        amount: money(payment.amount),
        status: payment.status,
    })),
);
</script>

<template>
    <Head :title="user ? tl(user.name) : t('users.profile')" />

    <EmptyPlaceholder v-if="!user" :title="t('users.profile.notFound')" />

    <template v-else>
        <PageHeader
            :title="tl(user.name)"
            :subtitle="
                t('users.profile.subtitle', {
                    id: user.id,
                    source: tl(user.source),
                    governorate: tl(user.governorate),
                })
            "
        >
            <!-- Individual-recipient messaging is not part of the bulk-message design. -->
            <template #actions>
                <AdminButton variant="soft" inactive>
                    {{ t('users.profile.sendNotification') }}
                </AdminButton>
                <AdminButton inactive>
                    {{ t('users.profile.sendMessage') }}
                </AdminButton>
            </template>
        </PageHeader>

        <EmptyPlaceholder
            v-if="!profile"
            icon="user"
            :title="t('users.profile.noDetailsTitle')"
            :body="t('users.profile.noDetails')"
        />

        <template v-else>
            <!-- User profile: usage summary + account -->
            <div class="grid gap-3 lg:grid-cols-2">
                <DetailCard
                    :title="t('users.profile.usage')"
                    :rows="usageRows"
                />
                <DetailCard
                    :title="t('users.profile.account')"
                    :rows="accountRows"
                />
            </div>

            <TabNav :items="tabs" :label="t('users.profile')" />

            <!-- Activity -->
            <template v-if="tab === 'activity'">
                <InfoBox
                    compact
                    :title="t('users.activity.summary')"
                    :body="t('users.activity.summaryBody')"
                />
                <SectionCard :title="t('users.vehicles.title')" dense>
                    <DataTable :columns="vehicleColumns" :rows="vehicleRows">
                        <template #cell-status="{ row }">
                            <StatusBadge
                                :label="t(row.status.label)"
                                :tone="row.status.tone"
                            />
                        </template>
                    </DataTable>
                </SectionCard>
                <SectionCard :title="t('users.bookings.latest')" dense>
                    <DataTable :columns="bookingColumns" :rows="bookingRows">
                        <template #cell-status="{ row }">
                            <StatusBadge
                                :label="t(row.status.label)"
                                :tone="row.status.tone"
                            />
                        </template>
                    </DataTable>
                </SectionCard>
            </template>

            <!-- Vehicles -->
            <template v-else-if="tab === 'vehicles'">
                <SectionCard :title="t('users.vehicles.title')" dense>
                    <DataTable :columns="vehicleColumns" :rows="vehicleRows">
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
                    :title="t('users.vehicles.linked')"
                    :body="t('users.vehicles.linkedBody')"
                />
            </template>

            <!-- Bookings -->
            <template v-else-if="tab === 'bookings'">
                <FilterBar>
                    <FilterChip :label="t('users.filter.periodAll')" dropdown />
                    <FilterChip :label="t('users.filter.garageAll')" dropdown />
                    <FilterChip :label="t('users.filter.statusAll')" dropdown />
                </FilterBar>
                <SectionCard :title="t('users.bookings.log')" dense>
                    <DataTable :columns="bookingColumns" :rows="bookingRows">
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
                    :title="t('users.bookings.summary')"
                    :body="t('users.bookings.summaryBody')"
                />
            </template>

            <!-- Fines -->
            <template v-else-if="tab === 'fines'">
                <FilterBar>
                    <FilterChip :label="t('users.filter.periodAll')" dropdown />
                    <FilterChip :label="t('users.filter.statusAll')" dropdown />
                </FilterBar>
                <SectionCard :title="t('users.fines.title')" dense>
                    <DataTable
                        :columns="fineColumns"
                        :rows="fineRows"
                        :row-href="
                            (row) =>
                                row.id === 'VI-00631'
                                    ? '/fines/VI-00631'
                                    : undefined
                        "
                        min-width="760px"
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
                    :title="t('users.fines.total')"
                    :body="t('users.fines.totalBody')"
                />
            </template>

            <!-- Subscriptions (empty state from the design) -->
            <template v-else-if="tab === 'subscriptions'">
                <SectionCard :title="t('users.subscriptions.title')" dense>
                    <p class="text-body font-bold text-ink">
                        {{ t('users.subscriptions.empty') }}
                    </p>
                    <p class="text-control font-medium text-ink-muted">
                        {{ t('users.subscriptions.emptyBody') }}
                    </p>
                </SectionCard>
            </template>

            <!-- Payments -->
            <template v-else-if="tab === 'payments'">
                <FilterBar>
                    <FilterChip :label="t('users.filter.periodAll')" dropdown />
                    <FilterChip :label="t('users.filter.typeAll')" dropdown />
                    <FilterChip
                        :label="t('users.filter.paymentStatus')"
                        dropdown
                    />
                </FilterBar>
                <SectionCard :title="t('users.payments.title')" dense>
                    <DataTable
                        :columns="paymentColumns"
                        :rows="paymentRows"
                        min-width="720px"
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
                    :title="t('users.payments.total')"
                    :body="t('users.payments.totalBody')"
                />
            </template>
        </template>
    </template>
</template>
