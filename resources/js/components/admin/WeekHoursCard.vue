<script setup lang="ts">
import SectionCard from '@/components/admin/SectionCard.vue';
import { useI18n } from '@/i18n';
import type { TranslationKey } from '@/i18n';
import { DAYS } from '@/mocks/garages';
import type { WeekHours } from '@/mocks/garages';

// ساعات التشغيل الأسبوعية: Saturday → Friday, Friday highlighted.
defineProps<{ hours: WeekHours; note: TranslationKey }>();

const { t, date } = useI18n();

function time(hhmm: string): string {
    return date(`2025-05-24T${hhmm}`, {
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23',
    });
}
</script>

<template>
    <SectionCard :title="t('garage.hours')">
        <p class="-mt-1 text-body font-medium text-ink-muted">{{ t(note) }}</p>
        <div class="grid grid-cols-2 gap-2 sm:grid-cols-4 xl:grid-cols-7">
            <div
                v-for="(day, index) in DAYS"
                :key="day"
                :class="[
                    'flex flex-col items-center gap-1 rounded-control p-2.5 text-center',
                    index === DAYS.length - 1 ? 'bg-brand-soft' : 'bg-canvas',
                ]"
            >
                <span class="text-control font-medium text-ink">{{
                    t(day)
                }}</span>
                <span
                    v-if="hours[index]"
                    class="text-label font-medium text-ink-muted"
                    dir="ltr"
                >
                    {{ time(hours[index]![0]) }}–{{ time(hours[index]![1]) }}
                </span>
                <span v-else class="text-body font-medium text-ink-muted">
                    {{ t('garage.unavailable') }}
                </span>
            </div>
        </div>
    </SectionCard>
</template>
