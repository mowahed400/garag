import { reactive, watch } from 'vue';
import { useI18n } from '@/i18n';
import { initialMessage, isMessageDraft } from '@/lib/messageDemo';
import type { MessageState } from '@/lib/messageDemo';

let clientState: MessageState | undefined;
export function useMessageDemo() {
    const { t, locale } = useI18n();
    const seed = () =>
        initialMessage(
            t('workflow.messages.sampleTitle'),
            t('workflow.messages.sampleBody'),
            locale.value,
        );
    const state =
        typeof window !== 'undefined' && clientState
            ? clientState
            : reactive<MessageState>({ draft: seed(), deliveries: [] });
    if (typeof window !== 'undefined' && !clientState) {
        try {
            const saved: unknown = JSON.parse(
                sessionStorage.getItem('message-demo:v1') ?? 'null',
            );
            if (saved && typeof saved === 'object') {
                const data = saved as Record<string, unknown>;
                if (isMessageDraft(data.draft)) state.draft = data.draft;
                if (Array.isArray(data.deliveries))
                    state.deliveries = data.deliveries.filter(
                        (item) =>
                            isMessageDraft(item) &&
                            'id' in item &&
                            typeof item.id === 'string',
                    );
            }
        } catch {
            /* Ignore invalid or unavailable storage. */
        }
        clientState = state;
    }
    watch(
        state,
        () => {
            try {
                sessionStorage.setItem(
                    'message-demo:v1',
                    JSON.stringify(state),
                );
            } catch {
                /* The in-memory demo remains available. */
            }
        },
        { deep: true, flush: 'sync' },
    );
    function reset() {
        Object.assign(state.draft, seed());
    }
    return { state, draft: state.draft, deliveries: state.deliveries, reset };
}
