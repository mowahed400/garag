import { router } from '@inertiajs/vue3';
import { useEventListener } from '@vueuse/core';
import { onUnmounted } from 'vue';
import { useI18n } from '@/i18n';

/** Asks before leaving a form whose changes were not saved. */
export function useUnsavedGuard(isDirty: () => boolean): void {
    const { t } = useI18n();

    const stop = router.on('before', (event) => {
        const { method, prefetch } = event.detail.visit;

        if (method === 'get' && !prefetch && isDirty()) {
            return window.confirm(t('website.unsaved'));
        }
    });
    onUnmounted(stop);

    useEventListener(window, 'beforeunload', (event) => {
        if (isDirty()) {
            event.preventDefault();
        }
    });
}
