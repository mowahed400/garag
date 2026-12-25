<script setup lang="ts">
import { Head, Link, setLayoutProps } from '@inertiajs/vue3';
import { computed, ref, watch, watchEffect } from 'vue';
import AdminButton from '@/components/admin/AdminButton.vue';
import FinanceBlock from '@/components/admin/FinanceBlock.vue';
import FilterBar from '@/components/admin/FilterBar.vue';
import FilterChip from '@/components/admin/FilterChip.vue';
import FilterSearch from '@/components/admin/FilterSearch.vue';
import PageHeader from '@/components/admin/PageHeader.vue';
import SectionCard from '@/components/admin/SectionCard.vue';
import StatCard from '@/components/admin/StatCard.vue';
import StatGrid from '@/components/admin/StatGrid.vue';
import TabNav from '@/components/admin/TabNav.vue';
import Stepper from '@/components/admin/Stepper.vue';
import { useFinanceFormat } from '@/composables/useFinanceFormat';
import { useI18n } from '@/i18n';
import { planDetails, planLabel } from '@/mocks/companies';
import { operationsScreens } from '@/mocks/operations';
import type {
    OperationsScreen,
    OperationsScreenName,
} from '@/mocks/operations';
import { useMessageDemo } from '@/composables/useMessageDemo';

const props = defineProps<{ screen: OperationsScreenName }>();
const { t, n, money } = useI18n();
const { format } = useFinanceFormat();
const page = computed<OperationsScreen>(() => operationsScreens[props.screen]);
const search = ref('');
watch(
    () => props.screen,
    () => {
        search.value = '';
    },
);
const normalize = (text: string) =>
    text
        .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
        .toLowerCase();
const blocks = computed(() =>
    page.value.blocks.map((block) =>
        block.kind === 'table' && search.value.trim()
            ? {
                  ...block,
                  rows: block.rows.filter((row) =>
                      row.cells.some((cell) =>
                          normalize(format(cell.value)).includes(
                              normalize(search.value.trim()),
                          ),
                      ),
                  ),
              }
            : block,
    ),
);
const plans = (['basic', 'pro', 'enterprise'] as const).map((id) => ({
    id,
    ...planDetails[id],
}));
const messageArea = computed(() =>
    ['messages', 'messageLog'].includes(props.screen),
);
const { deliveries } = useMessageDemo();
watchEffect(() =>
    setLayoutProps({
        breadcrumbs: [
            props.screen === 'invoice'
                ? { ar: 'تفاصيل الفاتورة', en: 'Invoice details' }
                : props.screen === 'fine'
                  ? { ar: 'تفاصيل المخالفة', en: 'Violation details' }
                  : props.screen === 'messageLog'
                    ? 'workflow.messages.log'
                    : page.value.navKey,
        ],
    }),
);
</script>

<template>
    <Head :title="t(page.title)" />
    <PageHeader :title="t(page.title)" :subtitle="t(page.subtitle)">
        <template #actions>
            <AdminButton
                v-for="action in page.actions"
                :key="action.label"
                :href="action.href"
                :inactive="action.inactive"
                >{{ t(action.label) }}</AdminButton
            >
        </template>
    </PageHeader>
    <TabNav
        v-if="messageArea"
        :items="[
            {
                label: t('workflow.messages.center'),
                href: '/messages',
                active: screen === 'messages',
            },
            {
                label: t('workflow.messages.log'),
                href: '/messages/log',
                active: screen === 'messageLog',
            },
        ]"
    />
    <Stepper
        v-if="screen === 'messageLog' && deliveries.length"
        :steps="[
            t('workflow.messages.stepAudience'),
            t('workflow.messages.stepPreview'),
            t('workflow.messages.log'),
        ]"
        :current="2"
        tone="brand"
    />
    <TabNav
        v-if="screen === 'roles'"
        :items="[
            { label: t('workflow.roles.admin'), href: '/roles', active: true },
            { label: t('workflow.roles.assignments'), inactive: true },
            { label: t('workflow.roles.security'), inactive: true },
        ]"
    />
    <FilterBar v-if="page.filters.length || page.search">
        <FilterSearch
            v-if="page.search && screen !== 'fines'"
            v-model="search"
            :placeholder="t(page.search)"
        />
        <FilterChip
            v-for="filter in page.filters"
            :key="filter"
            :label="t(filter)"
        />
        <!-- The violations screen has its search last (Figma 23:2387) -->
        <FilterSearch
            v-if="page.search && screen === 'fines'"
            v-model="search"
            :placeholder="t(page.search)"
        />
    </FilterBar>
    <div v-if="screen === 'subscriptions'" class="grid gap-3 lg:grid-cols-3">
        <Link
            v-for="plan in plans"
            :key="plan.id"
            :href="`/subscriptions/plans/${plan.id}`"
            :class="[
                'flex min-w-0 flex-col gap-2 rounded-card border p-4 focus-visible:outline-2 focus-visible:outline-brand',
                plan.id === 'pro'
                    ? 'border-navy bg-navy text-white'
                    : 'border-line bg-white text-ink',
            ]"
        >
            <h2 class="text-title font-extrabold">
                {{ t(planLabel[plan.id]) }}
            </h2>
            <p
                :class="[
                    'text-label',
                    plan.id === 'pro' ? 'text-navy-fg' : 'text-ink-muted',
                ]"
            >
                {{
                    t('workflow.plan.summary', {
                        capacity: n(plan.cap),
                        rate: n(plan.commissionRate),
                    })
                }}
            </p>
            <p class="text-kpi font-extrabold">
                {{
                    t('workflow.plan.monthlyPrice', {
                        amount: money(plan.monthlyFee),
                    })
                }}
            </p>
            <p
                :class="[
                    'text-body',
                    plan.id === 'pro' ? 'text-navy-fg' : 'text-ink-muted',
                ]"
            >
                {{
                    t('workflow.plan.annualPrice', {
                        amount: money(plan.monthlyFee * 10),
                    })
                }}
            </p>
        </Link>
    </div>
    <StatGrid
        v-if="page.stats.length"
        :columns="page.stats.length === 3 ? 3 : 4"
    >
        <StatCard
            v-for="(stat, index) in page.stats"
            :key="stat.label"
            :label="t(stat.label)"
            :value="format(stat.value)"
            :hint="t(stat.hint)"
            :dark="index === 0"
        />
    </StatGrid>
    <SectionCard
        v-if="screen === 'messageLog' && deliveries.length"
        :title="t('workflow.messages.simulations')"
        :subtitle="t('workflow.form.demo')"
    >
        <div
            v-for="delivery in deliveries"
            :key="delivery.id"
            class="flex flex-wrap justify-between gap-2 rounded-chip bg-canvas p-3"
        >
            <span class="font-bold break-words">{{ delivery.title }}</span>
            <span>{{
                delivery.channels
                    .map((channel) => t(`workflow.messages.${channel}`))
                    .join(' + ')
            }}</span>
            <span>{{
                delivery.mode === 'later' ? t('ops.scheduled') : t('ops.sent')
            }}</span>
        </div>
    </SectionCard>
    <FinanceBlock
        v-for="(block, index) in blocks"
        :key="`${screen}-${index}`"
        :block="block"
        area="operations"
    />
    <p
        v-if="
            search &&
            blocks.some((block) => block.kind === 'table' && !block.rows.length)
        "
        class="text-body text-ink-muted"
        role="status"
    >
        {{ t('workflow.form.empty') }}
    </p>
    <div
        v-if="page.footerActions.length"
        class="flex flex-wrap justify-end gap-2"
    >
        <AdminButton
            v-for="(action, index) in page.footerActions"
            :key="action.label"
            :href="action.href"
            :inactive="action.inactive"
            :variant="index === 0 ? 'primary' : 'secondary'"
            >{{ t(action.label) }}</AdminButton
        >
    </div>
</template>
