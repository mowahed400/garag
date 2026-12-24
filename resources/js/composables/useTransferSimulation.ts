import { reactive, watch } from 'vue';
import {
    initialTransfer,
    restoreTransfer,
    TRANSFER_STORAGE_KEY,
} from '@/lib/transferSimulation';

export function useTransferSimulation() {
    let saved: string | null = null;
    try {
        saved = sessionStorage.getItem(TRANSFER_STORAGE_KEY);
    } catch {
        /* Storage is optional for the demo. */
    }
    const draft = reactive(restoreTransfer(saved));
    watch(
        draft,
        () => {
            try {
                sessionStorage.setItem(
                    TRANSFER_STORAGE_KEY,
                    JSON.stringify(draft),
                );
            } catch {
                /* Keep the in-memory flow usable. */
            }
        },
        { deep: true, flush: 'sync' },
    );
    function reset() {
        Object.assign(draft, initialTransfer());
    }
    return { draft, reset };
}
