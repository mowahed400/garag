<script setup lang="ts">
import { Link, usePage } from '@inertiajs/vue3';
import type { InertiaLinkProps } from '@inertiajs/vue3';
import { onKeyStroke } from '@vueuse/core';
import { storeToRefs } from 'pinia';
import { computed, nextTick, ref, watch } from 'vue';
import { useSiteI18n } from '@/i18n/site';
import { garageRegister } from '@/navigation/site';
import { apps, governorates, services } from '@/routes/site';
import { index as explore } from '@/routes/site/explore';
import { useAssistantStore } from '@/stores/assistant';
import type { AssistantMessage } from '@/stores/assistant';
import type { SiteAssistantTopic } from '@/types/site';
import SiteIcon from './SiteIcon.vue';

/**
 * Open Mawqif assistant (Figma 13:439) + Mawqif | chat assistant (13:443).
 * A scripted helper: topics are managed in the dashboard; typed questions get
 * a fixed reply. Nothing leaves the browser.
 */
const { t } = useSiteI18n();
const assistant = useAssistantStore();
const { open, messages, started } = storeToRefs(assistant);

const draft = ref('');
const log = ref<HTMLElement | null>(null);
const input = ref<HTMLInputElement | null>(null);

const routes: Record<
    NonNullable<SiteAssistantTopic['link']>,
    () => NonNullable<InertiaLinkProps['href']>
> = {
    explore: () => explore(),
    governorates: () => governorates(),
    services: () => services(),
    apps: () => apps(),
    register: () => garageRegister(),
};

const page = usePage();
const topics = computed(() => page.props.site?.assistant ?? []);

function topicOf(message: AssistantMessage): SiteAssistantTopic | undefined {
    return 'topicId' in message
        ? topics.value.find((topic) => topic.id === message.topicId)
        : undefined;
}

function textOf(message: AssistantMessage): string {
    switch (message.kind) {
        case 'typed':
            return message.text;
        case 'fallback':
            return t('site.assistant.fallback');
        case 'question':
            return topicOf(message)?.question ?? '';
        case 'answer':
            return topicOf(message)?.answer ?? '';
    }
}

/** The page an answer points to. */
function linkOf(message: AssistantMessage) {
    const topic = message.kind === 'answer' ? topicOf(message) : undefined;

    return topic?.link && topic.linkLabel
        ? { href: routes[topic.link](), label: topic.linkLabel }
        : null;
}

function send(): void {
    assistant.send(draft.value);
    draft.value = '';
}

watch(
    () => messages.value.length,
    async () => {
        await nextTick();
        log.value?.scrollTo({
            top: log.value.scrollHeight,
            behavior: 'smooth',
        });
    },
);

watch(open, async (isOpen) => {
    if (isOpen) {
        await nextTick();
        input.value?.focus();
    }
});

onKeyStroke('Escape', () => assistant.close());
</script>

<template>
    <div
        class="fixed end-[14px] bottom-[14px] z-50 flex flex-col items-end gap-3"
    >
        <Transition
            enter-from-class="opacity-0 translate-y-2"
            leave-to-class="opacity-0 translate-y-2"
            enter-active-class="transition duration-150"
            leave-active-class="transition duration-150"
        >
            <section
                v-if="open"
                id="site-assistant"
                role="dialog"
                :aria-label="t('site.assistant.name')"
                class="flex max-h-[min(560px,calc(100dvh-100px))] w-[min(360px,calc(100vw-28px))] flex-col overflow-hidden rounded-site-card border border-site-line bg-white shadow-2xl"
            >
                <!-- Assistant header -->
                <header
                    class="flex items-center justify-between gap-3 bg-site-ink px-4 py-3.5 text-white"
                >
                    <div class="flex items-center gap-2.5">
                        <span
                            class="grid size-[27px] place-items-center text-site-mint"
                        >
                            <SiteIcon name="chat" :size="27" />
                        </span>
                        <div>
                            <p
                                class="text-[21px] leading-[1.32] font-extrabold"
                            >
                                {{ t('site.assistant.name') }}
                            </p>
                            <p
                                class="text-sm leading-[1.32] font-medium text-[#c8dce9]"
                            >
                                {{ t('site.assistant.role') }}
                            </p>
                        </div>
                    </div>
                    <button
                        type="button"
                        class="grid size-[35px] place-items-center rounded-control bg-[#29445e] text-white hover:bg-[#355571]"
                        :aria-label="t('site.assistant.close')"
                        @click="assistant.close()"
                    >
                        <SiteIcon name="close" :size="19" />
                    </button>
                </header>

                <!-- Conversation and topics -->
                <div
                    ref="log"
                    class="flex flex-1 flex-col gap-[11px] overflow-y-auto p-4"
                    aria-live="polite"
                >
                    <p
                        class="rounded-site-tile bg-site-surface p-3 text-[17px] leading-[1.35] font-medium text-site-ink"
                    >
                        {{ t('site.assistant.welcome') }}
                    </p>

                    <template v-for="message in messages" :key="message.id">
                        <p
                            v-if="
                                message.kind === 'question' ||
                                message.kind === 'typed'
                            "
                            class="max-w-[85%] self-end rounded-site-tile bg-site-green px-3 py-2 text-base leading-[1.4] font-medium text-white"
                        >
                            {{ textOf(message) }}
                        </p>
                        <div
                            v-else
                            class="flex max-w-[90%] flex-col items-start gap-2 rounded-site-tile bg-site-surface p-3 text-base leading-[1.45] font-medium text-site-ink"
                        >
                            <p>{{ textOf(message) }}</p>
                            <Link
                                v-if="linkOf(message)"
                                :href="linkOf(message)!.href"
                                class="inline-flex items-center gap-1.5 font-bold text-site-green hover:underline"
                                @click="assistant.close()"
                            >
                                {{ linkOf(message)!.label }}
                                <SiteIcon name="arrow" :size="16" />
                            </Link>
                        </div>
                    </template>

                    <div class="flex flex-col gap-[11px]">
                        <button
                            v-for="topic in topics"
                            :key="topic.id"
                            type="button"
                            class="flex min-h-[38px] items-center justify-between gap-2 rounded-[10px] border border-site-line px-[11px] text-start text-base font-bold text-site-ink transition-colors hover:border-site-green-line hover:bg-site-green-tint"
                            @click="assistant.ask(topic.id)"
                        >
                            {{ topic.question }}
                            <SiteIcon
                                name="arrow"
                                :size="16"
                                class="text-site-green"
                            />
                        </button>
                        <button
                            v-if="started"
                            type="button"
                            class="self-start text-sm font-bold text-site-muted hover:text-site-ink"
                            @click="assistant.reset()"
                        >
                            {{ t('site.assistant.reset') }}
                        </button>
                    </div>
                </div>

                <footer class="flex flex-col gap-2.5 px-4 pb-4">
                    <form
                        class="flex h-10 items-center gap-2 rounded-[10px] border border-transparent bg-site-surface ps-3 pe-1.5 focus-within:border-site-green"
                        @submit.prevent="send"
                    >
                        <input
                            ref="input"
                            v-model="draft"
                            type="text"
                            class="min-w-0 flex-1 bg-transparent text-base font-medium text-site-ink outline-none placeholder:text-site-muted"
                            :placeholder="t('site.assistant.placeholder')"
                            :aria-label="t('site.assistant.placeholder')"
                            maxlength="200"
                        />
                        <button
                            type="submit"
                            class="grid size-8 place-items-center rounded-chip text-site-muted hover:bg-site-green-soft hover:text-site-green"
                            :aria-label="t('site.assistant.send')"
                        >
                            <SiteIcon name="send" :size="19" />
                        </button>
                    </form>
                    <p
                        class="text-[13px] leading-[1.32] font-medium text-site-muted"
                    >
                        {{ t('site.assistant.warning') }}
                    </p>
                </footer>
            </section>
        </Transition>

        <button
            type="button"
            class="grid size-14 place-items-center rounded-full bg-site-green text-white shadow-lg transition-transform hover:scale-105"
            :aria-label="
                open ? t('site.assistant.close') : t('site.assistant.open')
            "
            :aria-expanded="open"
            aria-controls="site-assistant"
            @click="assistant.toggle()"
        >
            <SiteIcon :name="open ? 'close' : 'chat'" :size="24" />
        </button>
    </div>
</template>
