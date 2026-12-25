<script setup lang="ts">
import { Head, Link, router } from '@inertiajs/vue3';
import { computed } from 'vue';
import AdminButton from '@/components/admin/AdminButton.vue';
import DataTable from '@/components/admin/DataTable.vue';
import EmptyPlaceholder from '@/components/admin/EmptyPlaceholder.vue';
import FormSelect from '@/components/admin/FormSelect.vue';
import InfoBox from '@/components/admin/InfoBox.vue';
import SectionCard from '@/components/admin/SectionCard.vue';
import WebsiteHeader from '@/components/admin/website/WebsiteHeader.vue';
import { useI18n } from '@/i18n';
import { index, update } from '@/routes/website/applications';

/** Website setup · garage sign-up requests, newest first. */
type Status = 'new' | 'contacted' | 'approved' | 'rejected';

type Application = {
    id: number;
    name: string;
    phone: string;
    garageName: string;
    governorate: string;
    address: string;
    locale: string;
    status: Status;
    createdAt: string;
};

const props = defineProps<{
    status: Status | null;
    statuses: Status[];
    applications: {
        data: Application[];
        current_page: number;
        last_page: number;
        prev_page_url: string | null;
        next_page_url: string | null;
    };
}>();

defineOptions({ layout: { breadcrumbs: ['nav.website'] } });

const { t, date } = useI18n();

const columns = computed(() => [
    {
        key: 'garageName',
        label: t('website.applications.garage'),
        emphasis: true,
    },
    { key: 'name', label: t('website.applications.owner') },
    { key: 'phone', label: t('website.applications.phone') },
    { key: 'address', label: t('website.applications.address') },
    { key: 'locale', label: t('website.applications.locale') },
    { key: 'createdAt', label: t('website.applications.date') },
    { key: 'status', label: t('website.table.status') },
]);

const filters = computed(() => [
    { status: null, label: t('website.applications.all') },
    ...props.statuses.map((status) => ({
        status,
        label: t(`website.applications.status.${status}`),
    })),
]);

const options = computed(() =>
    props.statuses.map((status) => ({
        value: status,
        label: t(`website.applications.status.${status}`),
    })),
);

function setStatus(application: Application, status: string | undefined): void {
    router.visit(update(application.id), {
        data: { status: status ?? application.status },
        preserveScroll: true,
        preserveState: true,
    });
}
</script>

<template>
    <Head :title="`${t('website.tab.applications')} · ${t('nav.website')}`" />

    <WebsiteHeader :subtitle="t('website.applications.subtitle')" />

    <nav class="flex flex-wrap gap-2" :aria-label="t('website.table.status')">
        <Link
            v-for="filter in filters"
            :key="filter.label"
            :href="
                index(
                    filter.status
                        ? { query: { status: filter.status } }
                        : undefined,
                )
            "
            class="rounded-chip px-3 py-1.5 text-label font-bold"
            :class="
                filter.status === status
                    ? 'bg-ink text-white'
                    : 'border border-line bg-white text-ink hover:bg-canvas'
            "
            :aria-current="filter.status === status ? 'page' : undefined"
        >
            {{ filter.label }}
        </Link>
    </nav>

    <SectionCard
        v-if="applications.data.length"
        :title="t('website.tab.applications')"
        dense
    >
        <DataTable
            :columns="columns"
            :rows="applications.data"
            row-key="id"
            min-width="1040px"
        >
            <template #cell-phone="{ row }">
                <a
                    :href="`tel:${row.phone}`"
                    dir="ltr"
                    class="hover:underline"
                    >{{ row.phone }}</a
                >
            </template>
            <template #cell-address="{ row }">
                <span class="break-words">
                    {{ row.governorate }} · {{ row.address }}
                </span>
            </template>
            <template #cell-createdAt="{ row }">
                {{ date(row.createdAt) }}
            </template>
            <template #cell-status="{ row }">
                <FormSelect
                    compact
                    :model-value="row.status"
                    :options="options"
                    :aria-label="`${t('website.table.status')}: ${row.garageName}`"
                    @update:model-value="setStatus(row, $event)"
                />
            </template>
        </DataTable>

        <div
            v-if="applications.last_page > 1"
            class="flex flex-wrap items-center gap-3 pt-2"
        >
            <AdminButton
                variant="secondary"
                :href="applications.prev_page_url ?? undefined"
                :disabled="!applications.prev_page_url"
            >
                {{ t('website.applications.previous') }}
            </AdminButton>
            <span class="text-label font-medium text-ink-muted">
                {{
                    t('website.applications.page', {
                        page: applications.current_page,
                        total: applications.last_page,
                    })
                }}
            </span>
            <AdminButton
                variant="secondary"
                :href="applications.next_page_url ?? undefined"
                :disabled="!applications.next_page_url"
            >
                {{ t('website.applications.next') }}
            </AdminButton>
        </div>
    </SectionCard>
    <EmptyPlaceholder
        v-else
        :title="t('website.applications.empty')"
        :body="t('website.applications.emptyBody')"
        icon="message"
    />

    <InfoBox
        :title="t('website.applications.noteTitle')"
        :body="t('website.applications.note')"
    />
</template>
