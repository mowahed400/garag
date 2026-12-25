<script setup lang="ts">
import { Head, router, setLayoutProps } from '@inertiajs/vue3';
import { computed, onMounted, ref, watch } from 'vue';
import { toast } from 'vue-sonner';
import AdminButton from '@/components/admin/AdminButton.vue';
import ChoiceOption from '@/components/admin/ChoiceOption.vue';
import DetailCard from '@/components/admin/DetailCard.vue';
import FormField from '@/components/admin/FormField.vue';
import FormInput from '@/components/admin/FormInput.vue';
import FormSelect from '@/components/admin/FormSelect.vue';
import InfoBox from '@/components/admin/InfoBox.vue';
import PageHeader from '@/components/admin/PageHeader.vue';
import SectionCard from '@/components/admin/SectionCard.vue';
import Stepper from '@/components/admin/Stepper.vue';
import { useI18n } from '@/i18n';
import type { TranslationKey } from '@/i18n';
import { useMessageDemo } from '@/composables/useMessageDemo';
import {
    MESSAGE_CHANNELS,
    messageErrors,
    recordMessage,
} from '@/lib/messageDemo';
import type { MessageChannel } from '@/lib/messageDemo';

const props = defineProps<{ stage: 'create' | 'preview' }>();
const { t, n, locale } = useI18n();
const { state, draft, reset } = useMessageDemo();
const submitted = ref(false);
const errors = computed(() => messageErrors(draft));
const title = computed(() =>
    props.stage === 'create'
        ? 'workflow.messages.create'
        : 'workflow.messages.previewTitle',
);
const subtitle = computed(() =>
    props.stage === 'create'
        ? 'workflow.messages.subtitle'
        : 'workflow.messages.previewSubtitle',
);
const audiences = ['staff', 'owners', 'drivers', 'registrants'] as const;
const regions = ['baghdad', 'basra', 'all'] as const;
const label = (value: string) =>
    t(`workflow.messages.${value}` as TranslationKey);
const options = (values: readonly string[]) =>
    values.map((value) => ({ value, label: label(value) }));
const channelLabel = computed(() => draft.channels.map(label).join(' + '));
const previewChannels = computed(() =>
    draft.channels.map(label).join(t('workflow.messages.and')),
);
const scheduleLabel = computed(() => {
    if (draft.mode === 'now') return t('workflow.messages.now');
    const date = new Date(draft.scheduledAt + ':00Z');
    if (!Number.isFinite(date.getTime())) return '—';
    const day = new Intl.DateTimeFormat(
        locale.value === 'ar' ? 'ar-IQ-u-nu-arab' : 'en-GB',
        { day: 'numeric', month: 'long', timeZone: 'UTC' },
    ).format(date);
    const digits = { minimumIntegerDigits: 2 };
    const time = [date.getUTCHours() % 12 || 12, date.getUTCMinutes()]
        .map((part) => n(part, digits))
        .join(':');
    const period = t(
        date.getUTCHours() < 12
            ? 'workflow.messages.am'
            : 'workflow.messages.pm',
    );
    return `${day} · ${time} ${period}`;
});
const scopeLabel = computed(() =>
    draft.governorate === 'all'
        ? label('all')
        : t('workflow.messages.only', { place: label(draft.governorate) }),
);
const summary = computed(() => [
    { label: t('ops.audience'), value: label(draft.audience) },
    { label: t('workflow.messages.scope'), value: scopeLabel.value },
    {
        label: t('workflow.messages.recipients'),
        value:
            draft.audience === 'staff' && draft.governorate === 'baghdad'
                ? n(86)
                : '—',
    },
    { label: t('workflow.messages.channelsLabel'), value: channelLabel.value },
    { label: t('workflow.messages.localTime'), value: scheduleLabel.value },
]);
function syncStage() {
    submitted.value = false;
    setLayoutProps({ breadcrumbs: [title.value] });
    if (props.stage === 'create' && draft.submittedId) reset();
    if (props.stage === 'preview' && draft.submittedId)
        router.visit('/messages/log', { replace: true });
    else if (props.stage === 'preview' && errors.value.length)
        router.visit('/messages/create', { replace: true });
}
onMounted(syncStage);
watch(() => props.stage, syncStage);
function toggle(
    channel: MessageChannel,
    checked: string | boolean | undefined,
) {
    draft.channels = checked
        ? [...new Set([...draft.channels, channel])]
        : draft.channels.filter((item) => item !== channel);
}
function validate() {
    submitted.value = true;
    if (!errors.value.length) return true;
    toast.error(t('workflow.form.fix'));
    document.getElementById(`message-${errors.value[0]}`)?.focus();
    return false;
}
function preview() {
    if (validate()) router.visit('/messages/create/preview');
}
function confirm() {
    if (!validate()) return;
    if (recordMessage(state)) {
        toast.success(t('workflow.messages.confirmed'));
        router.visit('/messages/log');
    }
}
const error = (field: string) =>
    submitted.value && errors.value.includes(field)
        ? t(
              field === 'scheduledAt'
                  ? 'workflow.messages.invalidDate'
                  : 'workflow.form.required',
          )
        : undefined;
</script>

<template>
    <Head :title="t(title)" />
    <PageHeader :title="t(title)" :subtitle="t(subtitle)" />
    <Stepper
        v-if="stage === 'create'"
        :steps="[
            t('workflow.messages.stepAudience'),
            t('workflow.messages.stepPreview'),
            t('workflow.messages.log'),
        ]"
        :current="0"
        tone="brand"
    />
    <form
        v-if="stage === 'create'"
        class="flex flex-col gap-4"
        novalidate
        @submit.prevent="preview"
    >
        <SectionCard :title="t('workflow.messages.audienceChannels')">
            <div class="grid gap-3 md:grid-cols-2">
                <FormField
                    :label="t('workflow.messages.audience')"
                    for="message-audience"
                    :error="error('audience')"
                    ><FormSelect
                        id="message-audience"
                        v-model="draft.audience"
                        :options="options(audiences)"
                /></FormField>
                <FormField
                    :label="t('workflow.messages.governorate')"
                    for="message-governorate"
                    :error="error('governorate')"
                    ><FormSelect
                        id="message-governorate"
                        v-model="draft.governorate"
                        :options="options(regions)"
                /></FormField>
                <FormField
                    :label="t('workflow.messages.channels')"
                    for="message-channels"
                    :error="error('channels')"
                >
                    <div
                        id="message-channels"
                        tabindex="-1"
                        class="flex flex-wrap gap-2"
                        role="group"
                        :aria-label="t('workflow.messages.channels')"
                    >
                        <ChoiceOption
                            v-for="channel in MESSAGE_CHANNELS"
                            :key="channel"
                            type="checkbox"
                            :label="label(channel)"
                            :model-value="draft.channels.includes(channel)"
                            @update:model-value="toggle(channel, $event)"
                        />
                    </div>
                </FormField>
                <div class="flex flex-col gap-3">
                    <FormField
                        :label="t('workflow.messages.schedule')"
                        for="message-mode"
                        ><FormSelect
                            id="message-mode"
                            v-model="draft.mode"
                            :options="options(['now', 'later'])"
                    /></FormField>
                    <FormField
                        v-if="draft.mode === 'later'"
                        :label="t('workflow.messages.date')"
                        for="message-scheduledAt"
                        :error="error('scheduledAt')"
                        ><FormInput
                            id="message-scheduledAt"
                            v-model="draft.scheduledAt"
                            type="datetime-local"
                            :aria-invalid="!!error('scheduledAt')"
                    /></FormField>
                </div>
            </div>
        </SectionCard>
        <SectionCard :title="t('workflow.messages.content')">
            <div class="grid gap-3">
                <FormField
                    :label="t('workflow.messages.title')"
                    for="message-title"
                    :error="error('title')"
                    ><FormInput
                        id="message-title"
                        v-model="draft.title"
                        required
                        maxlength="160"
                        :aria-invalid="!!error('title')"
                /></FormField>
                <FormField
                    :label="t('workflow.messages.language')"
                    for="message-language"
                    ><FormSelect
                        id="message-language"
                        v-model="draft.language"
                        :options="[
                            {
                                value: 'ar',
                                label: t('workflow.messages.arabic'),
                            },
                            {
                                value: 'en',
                                label: t('workflow.messages.english'),
                            },
                        ]"
                /></FormField>
            </div>
            <FormField
                :label="t('workflow.messages.body')"
                for="message-body"
                :error="error('body')"
            >
                <textarea
                    id="message-body"
                    v-model="draft.body"
                    required
                    maxlength="2000"
                    rows="2"
                    :dir="draft.language === 'ar' ? 'rtl' : 'ltr'"
                    :lang="draft.language"
                    :aria-invalid="!!error('body')"
                    class="w-full rounded-chip border border-line bg-canvas p-3 text-body outline-none focus:border-brand aria-invalid:border-danger"
                />
            </FormField>
        </SectionCard>
        <div class="flex flex-wrap justify-end gap-2">
            <AdminButton type="submit">{{
                t('workflow.messages.preview')
            }}</AdminButton>
            <AdminButton
                variant="secondary"
                @click="toast.success(t('workflow.messages.saved'))"
                >{{ t('workflow.form.save') }}</AdminButton
            >
        </div>
    </form>
    <template v-else>
        <div class="grid items-start gap-3 lg:grid-cols-2">
            <section
                class="flex min-w-0 flex-col gap-[9px] rounded-card bg-navy p-4"
            >
                <h2 class="text-title font-extrabold text-white">
                    {{ t('workflow.messages.recipientPreview') }}
                </h2>
                <p class="text-label font-medium text-navy-fg">
                    {{ previewChannels }}
                </p>
                <div
                    :lang="draft.language"
                    :dir="draft.language === 'ar' ? 'rtl' : 'ltr'"
                    class="rounded-info bg-brand-soft p-4 break-words text-ink"
                >
                    <h3 class="text-body font-bold">{{ draft.title }}</h3>
                    <p
                        class="mt-1.5 text-control font-medium whitespace-pre-wrap text-ink-muted"
                    >
                        {{ draft.body }}
                    </p>
                </div>
            </section>
            <DetailCard
                :title="t('workflow.messages.options')"
                :rows="summary"
            />
        </div>
        <InfoBox
            small
            :title="t('workflow.messages.before')"
            :body="t('workflow.messages.beforeBody')"
        />
        <div class="flex flex-wrap justify-end gap-2">
            <AdminButton :disabled="!!draft.submittedId" @click="confirm">{{
                t(
                    draft.mode === 'later'
                        ? 'workflow.messages.confirm'
                        : 'workflow.messages.send',
                )
            }}</AdminButton>
            <AdminButton href="/messages/create" variant="secondary">{{
                t('workflow.messages.edit')
            }}</AdminButton>
        </div>
    </template>
</template>
