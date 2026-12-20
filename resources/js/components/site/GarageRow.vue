<script setup lang="ts">
import { useI18n } from '@/i18n';
import type { Garage } from '@/mocks/site';
import IconTile from './IconTile.vue';
import SitePill from './SitePill.vue';

/**
 * A garage in a list: icon · name + address · code pill.
 * `compact` is the explore results list (13:253, no icon, plain code);
 * `selectable` turns it into a button tied to the explore store.
 */
defineProps<{
    garage: Garage;
    compact?: boolean;
    selectable?: boolean;
    selected?: boolean;
}>();

defineEmits<{ select: [id: string] }>();

const { tl } = useI18n();
</script>

<template>
    <component
        :is="selectable ? 'button' : 'div'"
        :type="selectable ? 'button' : undefined"
        class="flex w-full items-center justify-between gap-3 text-start"
        :class="[
            compact
                ? 'min-h-[63px] rounded-site-tile border px-2.5 py-2 transition-colors'
                : 'min-h-[74px] py-3',
            compact &&
                (selected
                    ? 'border-site-green bg-site-green-tint'
                    : 'border-site-line hover:border-site-green-line hover:bg-site-green-tint/60'),
        ]"
        :aria-pressed="selectable ? selected : undefined"
        @click="selectable && $emit('select', garage.id)"
    >
        <div class="flex min-w-0 items-center gap-3">
            <IconTile v-if="!compact" name="car" size="sm" />
            <div class="min-w-0">
                <p
                    class="truncate leading-[1.32] font-bold text-site-ink"
                    :class="compact ? 'text-[19px]' : 'text-[21px]'"
                >
                    {{ tl(garage.name) }}
                </p>
                <p
                    class="truncate leading-[1.32] font-medium text-site-muted"
                    :class="compact ? 'text-[15px]' : 'text-base'"
                >
                    {{ tl(garage.address) }}
                </p>
            </div>
        </div>
        <span
            v-if="compact"
            class="shrink-0 text-sm font-bold text-site-muted"
            dir="ltr"
        >
            {{ garage.code }}
        </span>
        <SitePill v-else tone="muted" class="shrink-0" dir="ltr">
            {{ garage.code }}
        </SitePill>
    </component>
</template>
