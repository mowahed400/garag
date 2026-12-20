<script setup lang="ts">
import {
    DialogContent,
    DialogOverlay,
    DialogPortal,
    DialogRoot,
    DialogTitle,
} from 'reka-ui';
import AdminNavContent from '@/components/admin/AdminNavContent.vue';
import { useI18n } from '@/i18n';

/** Mobile drawer state (below lg); the desktop sidebar is always visible. */
const open = defineModel<boolean>('open', { default: false });

const { t } = useI18n();
</script>

<template>
    <!-- Desktop (≥ lg): fixed 242px sidebar, as in the design -->
    <aside
        class="sticky top-0 hidden h-screen w-[242px] shrink-0 overflow-y-auto border-e border-line bg-white lg:block"
    >
        <AdminNavContent />
    </aside>

    <!-- Mobile / tablet (< lg): the same navigation in a drawer at the start edge -->
    <DialogRoot v-model:open="open">
        <DialogPortal>
            <DialogOverlay
                class="fixed inset-0 z-40 bg-navy/40 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 lg:hidden"
            />
            <DialogContent
                class="fixed inset-y-0 start-0 z-50 w-[260px] max-w-[85vw] overflow-y-auto border-e border-line bg-white shadow-lg data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 lg:hidden"
                :aria-describedby="undefined"
            >
                <DialogTitle class="sr-only">{{
                    t('shell.mainNav')
                }}</DialogTitle>
                <AdminNavContent />
            </DialogContent>
        </DialogPortal>
    </DialogRoot>
</template>
