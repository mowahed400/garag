import { defineStore } from 'pinia';
import { computed, ref } from 'vue';

/**
 * A line of the conversation. Topics are kept by id, so the conversation
 * follows a language switch; what the visitor types is kept as typed.
 */
export type AssistantMessage = { id: number } & (
    | { kind: 'question' | 'answer'; topicId: number }
    | { kind: 'typed'; text: string }
    | { kind: 'fallback' }
);

type NewMessage = AssistantMessage extends infer Message
    ? Message extends AssistantMessage
        ? Omit<Message, 'id'>
        : never
    : never;

/**
 * Mawqif assistant (Figma 13:443): a scripted, frontend-only helper.
 * Nothing is sent anywhere; the conversation lives for the visit
 * (kept across page navigations, reset on reload).
 */
export const useAssistantStore = defineStore('assistant', () => {
    const open = ref(false);
    const messages = ref<AssistantMessage[]>([]);
    let nextId = 1;

    const started = computed(() => messages.value.length > 0);

    function toggle(): void {
        open.value = !open.value;
    }

    function close(): void {
        open.value = false;
    }

    function push(message: NewMessage): void {
        messages.value.push({ id: nextId++, ...message } as AssistantMessage);
    }

    function ask(topicId: number): void {
        push({ kind: 'question', topicId });
        push({ kind: 'answer', topicId });
    }

    function send(text: string): void {
        const value = text.trim();

        if (!value) {
            return;
        }

        push({ kind: 'typed', text: value });
        push({ kind: 'fallback' });
    }

    function reset(): void {
        messages.value = [];
    }

    return { open, messages, started, toggle, close, ask, send, reset };
});
