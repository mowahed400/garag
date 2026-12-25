<script setup lang="ts">
import { Head, Link, router } from '@inertiajs/vue3';
import { computed } from 'vue';
import { toast } from 'vue-sonner';
import AdminButton from '@/components/admin/AdminButton.vue';
import DataTable from '@/components/admin/DataTable.vue';
import EmptyPlaceholder from '@/components/admin/EmptyPlaceholder.vue';
import SectionCard from '@/components/admin/SectionCard.vue';
import StatusBadge from '@/components/admin/StatusBadge.vue';
import WebsiteHeader from '@/components/admin/website/WebsiteHeader.vue';
import { useI18n } from '@/i18n';
import type { TranslationKey } from '@/i18n';
import {
    create,
    destroy,
    edit,
    index,
    move,
    toggle,
} from '@/routes/website/content';
import type { WebsiteLocale } from '@/types/website';

/** Website setup · the items of one content list, in website order. */
type Item = { id: number; title: string; isActive: boolean; locales: string[] };

const props = defineProps<{
    type: string;
    types: string[];
    items: Item[];
    locales: WebsiteLocale[];
}>();

defineOptions({ layout: { breadcrumbs: ['nav.website'] } });

const { t } = useI18n();

const typeLabel = (type: string) => t(`website.type.${type}` as TranslationKey);

const columns = computed(() => [
    { key: 'title', label: t('website.table.title'), emphasis: true },
    { key: 'locales', label: t('website.table.locales') },
    { key: 'status', label: t('website.table.status'), class: 'max-w-24' },
    { key: 'actions', label: t('website.table.actions'), class: 'min-w-72' },
]);

const stay = { preserveScroll: true, preserveState: true };

function reorder(item: Item, direction: 'up' | 'down'): void {
    router.visit(move({ type: props.type, id: item.id }), {
        ...stay,
        data: { direction },
    });
}

function remove(item: Item): void {
    if (
        window.confirm(t('website.content.deleteConfirm', { name: item.title }))
    ) {
        router.visit(destroy({ type: props.type, id: item.id }), {
            ...stay,
            onError: (errors) => toast.error(Object.values(errors)[0]),
        });
    }
}

const action =
    'rounded-chip px-2 py-1 text-label font-bold hover:bg-brand-soft disabled:opacity-30';
</script>

<template>
    <Head :title="`${typeLabel(type)} · ${t('nav.website')}`" />

    <WebsiteHeader :subtitle="t('website.content.subtitle')">
        <template #actions>
            <AdminButton :href="create(type)">
                {{ t('website.content.add') }}
            </AdminButton>
        </template>
    </WebsiteHeader>

    <nav class="flex flex-wrap gap-2" :aria-label="t('website.tab.content')">
        <Link
            v-for="item in types"
            :key="item"
            :href="index(item)"
            class="rounded-chip px-3 py-1.5 text-label font-bold"
            :class="
                item === type
                    ? 'bg-ink text-white'
                    : 'border border-line bg-white text-ink hover:bg-canvas'
            "
            :aria-current="item === type ? 'page' : undefined"
        >
            {{ typeLabel(item) }}
        </Link>
    </nav>

    <SectionCard v-if="items.length" :title="typeLabel(type)" dense>
        <DataTable
            :columns="columns"
            :rows="items"
            row-key="id"
            min-width="820px"
        >
            <template #cell-locales="{ row }">
                <span class="flex flex-wrap gap-1" dir="ltr">
                    <span
                        v-for="locale in locales"
                        :key="locale.code"
                        class="rounded-row px-1.5 py-0.5 text-caption font-bold"
                        :class="
                            row.locales.includes(locale.code)
                                ? 'bg-success-soft text-success'
                                : 'border border-line text-ink-muted'
                        "
                        :title="
                            row.locales.includes(locale.code)
                                ? locale.label
                                : `${locale.label}: ${t('website.missing')}`
                        "
                    >
                        {{ locale.code }}
                    </span>
                </span>
            </template>
            <template #cell-status="{ row }">
                <StatusBadge
                    :label="
                        row.isActive
                            ? t('website.content.visible')
                            : t('website.content.hidden')
                    "
                    :tone="row.isActive ? 'success' : 'neutral'"
                />
            </template>
            <template #cell-actions="{ row }">
                <span class="flex flex-nowrap items-center">
                    <button
                        type="button"
                        :class="action"
                        :disabled="row.id === items[0]?.id"
                        :aria-label="t('website.content.up')"
                        :title="t('website.content.up')"
                        @click="reorder(row, 'up')"
                    >
                        ↑
                    </button>
                    <button
                        type="button"
                        :class="action"
                        :disabled="row.id === items.at(-1)?.id"
                        :aria-label="t('website.content.down')"
                        :title="t('website.content.down')"
                        @click="reorder(row, 'down')"
                    >
                        ↓
                    </button>
                    <Link
                        :href="edit({ type, id: row.id })"
                        :class="[action, 'text-brand']"
                    >
                        {{ t('website.content.edit') }}
                    </Link>
                    <button
                        type="button"
                        :class="action"
                        @click="
                            router.visit(toggle({ type, id: row.id }), stay)
                        "
                    >
                        {{
                            row.isActive
                                ? t('website.content.hide')
                                : t('website.content.show')
                        }}
                    </button>
                    <button
                        type="button"
                        :class="[action, 'text-danger']"
                        @click="remove(row)"
                    >
                        {{ t('website.content.delete') }}
                    </button>
                </span>
            </template>
        </DataTable>
    </SectionCard>
    <EmptyPlaceholder
        v-else
        :title="t('website.content.empty')"
        :body="t('website.content.emptyBody')"
        icon="globe"
    />
</template>
