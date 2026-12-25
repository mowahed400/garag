<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import { computed, nextTick, reactive, ref, watch } from 'vue';
import { toast } from 'vue-sonner';
import AdminButton from '@/components/admin/AdminButton.vue';
import DetailCard from '@/components/admin/DetailCard.vue';
import FormField from '@/components/admin/FormField.vue';
import InfoBox from '@/components/admin/InfoBox.vue';
import PageHeader from '@/components/admin/PageHeader.vue';
import SectionCard from '@/components/admin/SectionCard.vue';
import TextWithIds from '@/components/admin/TextWithIds.vue';
import { useI18n } from '@/i18n';

defineOptions({
    layout: { breadcrumbs: [{ ar: 'محادثة الدعم', en: 'Support thread' }] },
});
const { t, time } = useI18n();
const state = reactive<{
    closed: boolean;
    replies: { text: string; time: string }[];
}>({ closed: false, replies: [] });
try {
    const saved: unknown = JSON.parse(
        sessionStorage.getItem('support-demo:SUP-0184') ?? 'null',
    );
    if (saved && typeof saved === 'object') {
        const value = saved as Record<string, unknown>;
        state.closed = value.closed === true;
        if (Array.isArray(value.replies))
            state.replies = value.replies.filter(
                (reply): reply is { text: string; time: string } =>
                    !!reply &&
                    typeof reply.text === 'string' &&
                    /^\d{2}:\d{2}$/.test(reply.time),
            );
    }
} catch {
    /* Invalid saved conversations are ignored. */
}
watch(
    state,
    () => {
        try {
            sessionStorage.setItem(
                'support-demo:SUP-0184',
                JSON.stringify(state),
            );
        } catch {
            /* Local conversation remains usable. */
        }
    },
    { deep: true },
);
const reply = ref('');
const submitted = ref(false);
const rows = computed(() => [
    {
        label: t('workflow.support.status'),
        value: t(
            state.closed
                ? 'workflow.support.closed'
                : state.replies.length
                  ? 'workflow.support.progress'
                  : 'workflow.support.waiting',
        ),
    },
    {
        label: t('workflow.support.priority'),
        value: t('workflow.support.normal'),
    },
    {
        label: t('workflow.support.assignee'),
        value: t('workflow.support.sara'),
    },
    { label: t('workflow.support.booking'), value: 'BK-20431' },
    { label: t('workflow.support.requester'), value: 'U-10428' },
]);
const messages = computed(() => [
    {
        author: t('workflow.support.noorFirst'),
        text: t('workflow.support.first'),
        staff: false,
    },
    {
        author: t('workflow.support.saraReply'),
        text: t('workflow.support.second'),
        staff: true,
    },
    {
        author: t('workflow.support.noorLast'),
        text: t('workflow.support.third'),
        staff: false,
    },
    ...state.replies.map((message) => ({
        author: `${t('workflow.support.you')} · ${time(message.time)}`,
        text: message.text,
        staff: true,
    })),
]);
async function send() {
    if (state.closed) return;
    submitted.value = true;
    if (!reply.value.trim() || reply.value.length > 2000) {
        document.getElementById('support-reply')?.focus();
        return;
    }
    const now = new Date();
    const timestamp = new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Asia/Baghdad',
        hourCycle: 'h23',
    }).format(now);
    state.replies.push({ text: reply.value.trim(), time: timestamp });
    reply.value = '';
    submitted.value = false;
    toast.success(t('workflow.support.sent'));
    await nextTick();
    document.getElementById('support-reply')?.focus();
}
function close() {
    state.closed = true;
    toast.success(t('workflow.support.closedNotice'));
}
</script>

<template>
    <Head :title="t('workflow.support.title')" />
    <PageHeader
        :title="t('workflow.support.title')"
        :subtitle="t('workflow.support.subtitle')"
    >
        <template #actions
            ><AdminButton :disabled="state.closed" @click="close">{{
                t('workflow.support.close')
            }}</AdminButton></template
        >
    </PageHeader>
    <div class="grid items-start gap-3 xl:grid-cols-[810fr_319fr]">
        <SectionCard
            :title="t('workflow.support.thread')"
            :subtitle="t('workflow.support.today')"
        >
            <div
                role="log"
                :aria-label="t('workflow.support.thread')"
                aria-live="polite"
                class="flex flex-col gap-3"
            >
                <div
                    v-for="(message, index) in messages"
                    :key="index"
                    :class="[
                        'rounded-info p-3 break-words',
                        message.staff ? 'bg-brand-soft' : 'bg-canvas',
                    ]"
                >
                    <p class="mb-1 text-body font-bold">
                        {{ message.author }}
                    </p>
                    <p
                        class="text-control font-medium whitespace-pre-wrap text-ink-muted"
                    >
                        <TextWithIds :text="message.text" />
                    </p>
                </div>
            </div>
            <form
                v-if="!state.closed"
                class="flex flex-col gap-3"
                @submit.prevent="send"
            >
                <div
                    class="flex flex-col gap-2 rounded-card border border-line p-4"
                >
                    <h3 class="text-title font-bold">
                        {{ t('workflow.support.reply') }}
                    </h3>
                    <FormField
                        :label="t('workflow.support.message')"
                        for="support-reply"
                        :error="
                            submitted && !reply.trim()
                                ? t('workflow.form.required')
                                : undefined
                        "
                    >
                        <textarea
                            id="support-reply"
                            v-model="reply"
                            maxlength="2000"
                            rows="1"
                            :placeholder="t('workflow.support.placeholder')"
                            :aria-invalid="submitted && !reply.trim()"
                            class="w-full rounded-chip border border-line bg-canvas p-3 text-body outline-none focus:border-brand aria-invalid:border-danger"
                        />
                    </FormField>
                </div>
                <div class="flex flex-wrap justify-end gap-2">
                    <AdminButton type="submit">{{
                        t('workflow.support.send')
                    }}</AdminButton>
                    <AdminButton variant="secondary" inactive>{{
                        t('workflow.support.attach')
                    }}</AdminButton>
                </div>
            </form>
            <InfoBox
                v-else
                :title="t('workflow.support.closed')"
                :body="t('workflow.support.closedNotice')"
            />
        </SectionCard>
        <DetailCard :title="t('workflow.support.about')" :rows="rows" />
    </div>
</template>
