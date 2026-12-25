<script setup lang="ts">
import { Head, router, setLayoutProps } from '@inertiajs/vue3';
import { computed, onMounted, ref, watch, watchEffect } from 'vue';
import AdminButton from '@/components/admin/AdminButton.vue';
import DetailCard from '@/components/admin/DetailCard.vue';
import FinanceTabs from '@/components/admin/FinanceTabs.vue';
import FormField from '@/components/admin/FormField.vue';
import FormInput from '@/components/admin/FormInput.vue';
import FormSelect from '@/components/admin/FormSelect.vue';
import InfoBox from '@/components/admin/InfoBox.vue';
import PageHeader from '@/components/admin/PageHeader.vue';
import SectionCard from '@/components/admin/SectionCard.vue';
import Stepper from '@/components/admin/Stepper.vue';
import { useTransferSimulation } from '@/composables/useTransferSimulation';
import type { Localized, TranslationKey } from '@/i18n';
import { useI18n } from '@/i18n';
import {
    normalizeTransferAmount,
    parseTransferAmount,
    TRANSFER_BALANCE,
    TRANSFER_ID,
    transferBalances,
    transitionTransfer,
    validTransfer,
} from '@/lib/transferSimulation';
import type { TransferStage } from '@/lib/transferSimulation';
import {
    show as statement,
    transfers as history,
} from '@/routes/finance/wallets';
import {
    create,
    review,
    processing,
    completed,
    failed,
} from '@/routes/finance/wallets/transfers';

const props = defineProps<{ stage: TransferStage }>();
const { t, n, money, locale } = useI18n();
const { draft, reset } = useTransferSimulation();
const submitted = ref(false);
const amount = computed(() => parseTransferAmount(draft.amount));
const balances = computed(() => transferBalances(draft));
const remaining = computed(() => TRANSFER_BALANCE - (amount.value ?? 0));
const amountInput = computed({
    get: () =>
        locale.value === 'ar'
            ? draft.amount
                  .replace(/\d/g, (digit) => n(Number(digit)))
                  .replace(/,/g, '٬')
            : draft.amount,
    set: (value: string | number) => {
        draft.amount = normalizeTransferAmount(String(value));
    },
});
const reason = computed({
    get: () => draft.reason ?? t('transfer.reasonValue'),
    set: (value: string | number) => {
        draft.reason = String(value);
    },
});
const titles: Record<TransferStage, TranslationKey> = {
    create: 'transfer.createTitle',
    review: 'transfer.reviewTitle',
    processing: 'transfer.processingTitle',
    completed: 'transfer.completedTitle',
    failed: 'transfer.failedTitle',
};
const subtitles: Record<TransferStage, TranslationKey> = {
    create: 'transfer.createSubtitle',
    review: 'transfer.reviewSubtitle',
    processing: 'transfer.processingSubtitle',
    completed: 'transfer.completedSubtitle',
    failed: 'transfer.failedSubtitle',
};
const statuses: Record<TransferStage, TranslationKey> = {
    create: 'transfer.stepPrepare',
    review: 'transfer.stepReview',
    processing: 'transfer.approvedStatus',
    completed: 'transfer.completedStatus',
    failed: 'transfer.failedStatus',
};
const terminal = computed(
    () => props.stage === 'completed' || props.stage === 'failed',
);
const steps = computed(() => [
    t('transfer.stepPrepare'),
    t('transfer.stepReview'),
    t(
        props.stage === 'completed'
            ? 'transfer.stepConfirmed'
            : props.stage === 'failed'
              ? 'transfer.stepFailed'
              : 'transfer.stepProcessing',
    ),
]);
const current = computed(() =>
    props.stage === 'create' ? 0 : props.stage === 'review' ? 1 : 2,
);
const sourceRows = computed(() => [
    { label: t('transfer.from'), value: t('transfer.sourceValue') },
    { label: t('transfer.to'), value: t('finance.al.mansour.company') },
    { label: t('transfer.bankAccount'), value: t('transfer.maskedAccount') },
    {
        label: t('finance.transfer.type.label'),
        value: draft.reason ?? t('transfer.typeValue'),
    },
]);
const reviewRows = computed(() => [
    { label: t('transfer.beforeApproval'), value: money(TRANSFER_BALANCE) },
    { label: t('transfer.toReserve'), value: money(amount.value ?? 0) },
    { label: t('transfer.afterApproval'), value: money(remaining.value) },
    { label: t('transfer.totalBefore'), value: money(TRANSFER_BALANCE) },
]);
const requestRows = computed(() => [
    { label: t('transfer.transferId'), value: TRANSFER_ID },
    { label: t('finance.amount'), value: money(amount.value ?? 0) },
    {
        label: t('finance.beneficiary'),
        value: t('finance.al.mansour.company.4215'),
    },
    { label: t('finance.status'), value: t(statuses[props.stage]) },
]);
const balanceRows = computed(() => [
    {
        label: t('finance.available.balance'),
        value: money(balances.value.available),
    },
    {
        label: t('finance.reserved.for.transfer'),
        value: money(balances.value.reserved),
    },
    {
        label: t(
            terminal.value ? 'transfer.totalAfter' : 'transfer.totalPending',
        ),
        value: money(balances.value.total),
    },
]);
const composition = computed(() => {
    const total = amount.value ?? 0;
    return total >= 4900
        ? t('transfer.composition', {
              booking: money(4900),
              other: money(total - 4900),
              total: money(total),
          })
        : t('transfer.partialComposition', { total: money(total) });
});
function stageUrl(stage: TransferStage): string {
    if (stage === 'create') return create('mansour').url;
    if (stage === 'review') return review('mansour').url;
    return { processing, completed, failed }[stage]({
        garage: 'mansour',
        transfer: TRANSFER_ID,
    }).url;
}
function guardRoute() {
    if (props.stage !== draft.stage)
        router.visit(stageUrl(draft.stage), { replace: true });
}
onMounted(guardRoute);
watch(
    () => props.stage,
    () => {
        submitted.value = false;
        guardRoute();
    },
);
// Last breadcrumb segment of each stage, shorter than the page title in Figma.
const crumbs: Record<TransferStage, Localized> = {
    create: { ar: 'إنشاء تحويل مستحقات', en: 'Create entitlement transfer' },
    review: { ar: 'مراجعة واعتماد تحويل', en: 'Review & approve transfer' },
    processing: { ar: 'تأكيد اعتماد تحويل', en: 'Transfer approval confirmed' },
    completed: { ar: 'تأكيد البنك', en: 'Bank confirmation' },
    failed: { ar: 'تعذّر التحويل', en: 'Transfer failed' },
};
watchEffect(() =>
    setLayoutProps({
        breadcrumbs: ['finance.transfers', crumbs[props.stage]],
    }),
);
function advance(next: TransferStage) {
    submitted.value = true;
    if (!validTransfer(draft)) {
        document
            .getElementById(
                amount.value === null
                    ? 'transfer-amount'
                    : draft.source !== 'mansour'
                      ? 'transfer-source'
                      : 'transfer-destination',
            )
            ?.focus();
        return;
    }
    if (transitionTransfer(draft, next)) router.visit(stageUrl(next));
}
function edit() {
    if (transitionTransfer(draft, 'create')) router.visit(stageUrl('create'));
}
function finish() {
    reset();
    router.visit(history('mansour'));
}
</script>

<template>
    <Head :title="t(titles[stage])" />
    <PageHeader
        :title="t(titles[stage])"
        :subtitle="t(subtitles[stage], { amount: money(amount ?? 0) })"
    />
    <FinanceTabs screen="transferFlow" />
    <Stepper
        :steps="steps"
        :current="current"
        :numbers="terminal ? [1, 2, 4] : undefined"
        tone="brand"
    />

    <form
        v-if="stage === 'create'"
        class="flex flex-col gap-4"
        novalidate
        @submit.prevent="advance('review')"
    >
        <SectionCard
            :title="t('transfer.formTitle')"
            :subtitle="t('transfer.formSubtitle')"
            large-subtitle
        >
            <div class="grid gap-3 md:grid-cols-2">
                <FormField
                    :label="t('transfer.sourceLabel')"
                    for="transfer-source"
                    :error="
                        submitted && draft.source !== 'mansour'
                            ? t('transfer.invalidParty')
                            : undefined
                    "
                >
                    <FormSelect
                        id="transfer-source"
                        v-model="draft.source"
                        :options="[
                            {
                                value: 'mansour',
                                label: t('transfer.sourceOption'),
                            },
                        ]"
                        :aria-invalid="submitted && draft.source !== 'mansour'"
                    />
                </FormField>
                <FormField
                    :label="t('transfer.destinationLabel')"
                    for="transfer-destination"
                    :error="
                        submitted && draft.destination !== 'owner-4215'
                            ? t('transfer.invalidParty')
                            : undefined
                    "
                >
                    <FormSelect
                        id="transfer-destination"
                        v-model="draft.destination"
                        :options="[
                            {
                                value: 'owner-4215',
                                label: t('transfer.destinationOption'),
                            },
                        ]"
                        :aria-invalid="
                            submitted && draft.destination !== 'owner-4215'
                        "
                    />
                </FormField>
                <FormField
                    :label="t('transfer.availableNow')"
                    for="transfer-balance"
                >
                    <FormInput
                        id="transfer-balance"
                        :model-value="money(TRANSFER_BALANCE)"
                        readonly
                    />
                </FormField>
                <FormField
                    :label="t('transfer.amountLabel')"
                    for="transfer-amount"
                    :error="
                        submitted && amount === null
                            ? t('transfer.invalidAmount', {
                                  amount: money(TRANSFER_BALANCE),
                              })
                            : undefined
                    "
                >
                    <div class="flex items-center gap-2">
                        <FormInput
                            id="transfer-amount"
                            v-model="amountInput"
                            inputmode="numeric"
                            required
                            :aria-invalid="submitted && amount === null"
                        />
                        <span class="shrink-0 text-label text-ink-muted">{{
                            t('currency.iqd')
                        }}</span>
                    </div>
                </FormField>
                <FormField :label="t('transfer.reason')" for="transfer-reason">
                    <FormInput
                        id="transfer-reason"
                        v-model="reason"
                        maxlength="160"
                    />
                </FormField>
                <FormField :label="t('transfer.method')" for="transfer-method">
                    <FormInput
                        id="transfer-method"
                        :model-value="t('transfer.methodValue')"
                        readonly
                    />
                </FormField>
            </div>
        </SectionCard>
        <InfoBox
            :title="t('transfer.afterReserve')"
            :body="
                amount !== null
                    ? t('transfer.afterReserveBody', {
                          amount: money(remaining),
                      })
                    : t('transfer.invalidAmount', {
                          amount: money(TRANSFER_BALANCE),
                      })
            "
        />
        <div class="flex flex-wrap gap-2">
            <AdminButton type="submit">{{
                t('transfer.continue')
            }}</AdminButton>
            <AdminButton variant="secondary" @click="finish">{{
                t('transfer.cancel')
            }}</AdminButton>
        </div>
    </form>

    <template v-else-if="stage === 'review'">
        <div class="grid items-start gap-3 lg:grid-cols-2">
            <DetailCard
                :title="t('transfer.sourceDestination')"
                :rows="sourceRows"
                value-style="small"
            />
            <DetailCard
                :title="t('transfer.balanceMatch')"
                :rows="reviewRows"
                value-style="small"
            />
        </div>
        <InfoBox :title="t('transfer.compositionTitle')" :body="composition" />
        <InfoBox
            :title="t('transfer.approvalTitle')"
            :body="t('transfer.approvalBody')"
        />
        <div class="flex flex-wrap gap-2">
            <AdminButton
                :disabled="draft.stage !== 'review'"
                @click="advance('processing')"
                >{{ t('transfer.approve') }}</AdminButton
            >
            <AdminButton variant="secondary" @click="edit">{{
                t('transfer.backEdit')
            }}</AdminButton>
        </div>
    </template>

    <template v-else>
        <div class="grid items-start gap-3 lg:grid-cols-2">
            <DetailCard
                :title="t('transfer.requestDetails')"
                :rows="requestRows"
                value-style="small"
            />
            <DetailCard
                :title="t('transfer.walletEffect')"
                :rows="balanceRows"
                value-style="small"
            />
        </div>
        <template v-if="stage === 'processing'">
            <InfoBox
                :title="t('transfer.nextTitle')"
                :body="t('transfer.nextBody')"
            />
            <InfoBox
                :title="t('transfer.simulation')"
                :body="t('transfer.simulationBody')"
            >
                <div class="flex flex-wrap gap-2">
                    <AdminButton
                        :disabled="draft.stage !== 'processing'"
                        @click="advance('completed')"
                        >{{ t('transfer.simulateSuccess') }}</AdminButton
                    >
                    <AdminButton
                        variant="secondary"
                        :disabled="draft.stage !== 'processing'"
                        @click="advance('failed')"
                        >{{ t('transfer.simulateFailure') }}</AdminButton
                    >
                </div>
            </InfoBox>
            <div class="flex flex-wrap gap-2">
                <AdminButton :href="history('mansour')">{{
                    t('transfer.backHistory')
                }}</AdminButton>
                <AdminButton :href="statement('mansour')" variant="secondary">{{
                    t('transfer.viewStatement')
                }}</AdminButton>
            </div>
        </template>
        <template v-else>
            <InfoBox
                :tone="stage === 'completed' ? 'success' : 'danger'"
                :title="
                    t(
                        stage === 'completed'
                            ? 'transfer.paidTitle'
                            : 'transfer.releasedTitle',
                    )
                "
                :body="
                    t(
                        stage === 'completed'
                            ? 'transfer.paidBody'
                            : 'transfer.releasedBody',
                        {
                            amount: money(
                                stage === 'completed'
                                    ? balances.available
                                    : (amount ?? 0),
                            ),
                        },
                    )
                "
            />
            <div class="flex flex-wrap gap-2">
                <AdminButton @click="finish">{{
                    t('transfer.finish')
                }}</AdminButton>
                <AdminButton
                    v-if="stage === 'failed'"
                    variant="secondary"
                    @click="edit"
                    >{{ t('transfer.retry') }}</AdminButton
                >
            </div>
        </template>
    </template>
</template>
