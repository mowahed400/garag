<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import { computed } from 'vue';
import AdminButton from '@/components/admin/AdminButton.vue';
import DataTable from '@/components/admin/DataTable.vue';
import DetailCard from '@/components/admin/DetailCard.vue';
import EmptyPlaceholder from '@/components/admin/EmptyPlaceholder.vue';
import PageHeader from '@/components/admin/PageHeader.vue';
import SectionCard from '@/components/admin/SectionCard.vue';
import StatusBadge from '@/components/admin/StatusBadge.vue';
import { useI18n } from '@/i18n';
import { memberProfiles, teamMembers } from '@/mocks/team';
import { create } from '@/routes/team';

/**
 * Team member profile (Figma 23:1738). Only Hassan Jassim (IN-032) is designed;
 * other members show their header from the team list.
 */
const props = defineProps<{ memberId: string }>();

defineOptions({ layout: { breadcrumbs: ['team.profile'] } });

const { t, tl, n, time } = useI18n();

const member = computed(() =>
    teamMembers.find((row) => row.id === props.memberId),
);
const profile = computed(() => memberProfiles[props.memberId]);

const assignmentRows = computed(() => {
    const p = profile.value!;

    return [
        { label: t('team.profile.route'), value: tl(p.route) },
        { label: t('team.profile.scope'), value: tl(p.scope) },
        {
            label: t('team.profile.visitsToday'),
            value: t('team.profile.visitsValue', {
                done: p.visits.done,
                planned: p.visits.planned,
            }),
        },
        {
            label: t('team.profile.violationsToday'),
            value: t('team.profile.violationsValue', {
                count: p.violationsToday,
            }),
        },
    ];
});

const accountRows = computed(() => {
    const m = member.value!;
    const p = profile.value!;

    return [
        { label: t('team.profile.role'), value: t(m.role) },
        { label: t('team.profile.organisation'), value: tl(p.organisation) },
        {
            label: t('team.profile.shift'),
            value: `${time(m.shift[0])}–${time(m.shift[1])}`,
        },
        {
            label: t('team.profile.accountStatus'),
            value: t(p.accountActive ? 'status.active' : 'common.dash'),
        },
    ];
});

const visitColumns = computed(() => [
    { key: 'place', label: t('team.visits.place'), emphasis: true },
    { key: 'time', label: t('team.visits.time') },
    { key: 'vehicles', label: t('team.visits.vehicles') },
    { key: 'result', label: t('team.visits.result') },
]);

const visitRows = computed(() =>
    (profile.value?.todayVisits ?? []).map((visit) => ({
        place: tl(visit.place),
        time: time(visit.time),
        vehicles:
            visit.vehicles === null ? t('common.dash') : n(visit.vehicles),
        result: visit.result,
    })),
);
</script>

<template>
    <Head :title="member ? tl(member.name) : t('team.profile')" />

    <EmptyPlaceholder v-if="!member" :title="t('team.profile.notFound')" />

    <template v-else>
        <PageHeader
            :title="tl(member.name)"
            :subtitle="
                t('team.profile.subtitle', {
                    role: t(member.role),
                    governorate: tl(member.governorate),
                    id: member.id,
                })
            "
        >
            <!-- Edit assignment: the add-member form, prefilled -->
            <template #actions>
                <AdminButton :href="create({ query: { member: member.id } })">
                    {{ t('team.profile.editAssignment') }}
                </AdminButton>
            </template>
        </PageHeader>

        <EmptyPlaceholder
            v-if="!profile"
            icon="user"
            :title="t('users.profile.noDetailsTitle')"
            :body="t('team.profile.noDetails')"
        />

        <template v-else>
            <!-- Member details: round assignment · account & permissions -->
            <div class="grid items-start gap-3 lg:grid-cols-2">
                <DetailCard
                    :title="t('team.profile.assignment')"
                    :rows="assignmentRows"
                />
                <DetailCard
                    :title="t('team.profile.account')"
                    :rows="accountRows"
                />
            </div>

            <SectionCard :title="t('team.visits')" dense>
                <DataTable :columns="visitColumns" :rows="visitRows">
                    <template #cell-result="{ row }">
                        <StatusBadge
                            :label="t(row.result.label)"
                            :tone="row.result.tone"
                        />
                    </template>
                </DataTable>
            </SectionCard>
        </template>
    </template>
</template>
