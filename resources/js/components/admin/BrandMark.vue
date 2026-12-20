<script setup lang="ts">
import AppIcon from '@/components/admin/AppIcon.vue';
import { useI18n } from '@/i18n';

const { t } = useI18n();
</script>

<template>
    <!-- Garajy brand: parking mark + "Garajy / MASTER ADMIN" -->
    <span class="flex items-center gap-2.5">
        <span class="flex rounded-info bg-brand-soft p-[9px]">
            <AppIcon name="parking" />
        </span>
        <span class="flex flex-col items-start whitespace-nowrap">
            <span class="text-logo font-extrabold text-ink">
                {{ t('app.name') }}
            </span>
            <span class="text-tag font-bold text-brand" dir="ltr">
                {{ t('app.tagline') }}
            </span>
        </span>
    </span>
</template>
