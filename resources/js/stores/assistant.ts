import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import type { Localized } from '@/i18n';
import type { AssistantTopic } from '@/mocks/site';
import { assistantFallback, assistantTopics } from '@/mocks/site';

export type AssistantMessage = {
    id: number;
    from: 'bot' | 'user';
    /** Bot copy is bilingual; what the visitor types is kept as typed. */
    text: Localized | string;
    link?: AssistantTopic['link'];
};

/**
 * Mawqif assistant (Figma 13:443): a scripted, frontend-only helper.
 * Nothing is sent anywhere; the conversation lives for the visit
 * (kept across page navigations, reset on reload).
 */
export const useAssistantStore = defineStore('assistant', () => {
    const open = ref(false);
    const messages = ref<AssistantMessage[]>([]);
    let nextId = 1;

    const topics = assistantTopics;
    const started = computed(() => messages.value.length > 0);

    function toggle(): void {
        open.value = !open.value;
    }

    function close(): void {
        open.value = false;
    }

    function push(message: Omit<AssistantMessage, 'id'>): void {
        messages.value.push({ id: nextId++, ...message });
    }

    function ask(topic: AssistantTopic): void {
        push({ from: 'user', text: topic.question });
        push({ from: 'bot', text: topic.answer, link: topic.link });
    }

    function send(text: string): void {
        const value = text.trim();

        if (!value) {
            return;
        }

        push({ from: 'user', text: value });
        push({ from: 'bot', text: assistantFallback });
    }

    function reset(): void {
        messages.value = [];
    }

    return { open, messages, topics, started, toggle, close, ask, send, reset };
});
