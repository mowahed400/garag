<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from '@/i18n';
import type { Garage } from '@/mocks/site';

/**
 * Illustrative city map (Baghdad map from the Mawqif app, 12:89 / 13:247).
 * The Figma map artwork could not be exported, so the background is drawn
 * here after the frame render: land, the Tigris, main roads, district names.
 * Garage markers come from the mocks; with `selectable` they are buttons
 * and the selected one shows its name (state lives in the explore store).
 */
const props = withDefaults(
    defineProps<{
        garages: Garage[];
        selectedId?: string | null;
        selectable?: boolean;
        /** Blue "you are here" dot of the hero preview. */
        showUser?: boolean;
    }>(),
    { selectedId: null },
);

defineEmits<{ select: [id: string] }>();

const { t, tl, n, locale } = useI18n();

const selected = computed(() =>
    props.garages.find((garage) => garage.id === props.selectedId),
);

const districts = computed(() =>
    locale.value === 'ar'
        ? {
              karrada: 'الكرادة',
              abuNuwas: 'شارع أبو نؤاس',
              tigris: 'نهر دجلة',
              bridge: 'جسر الجادرية',
          }
        : {
              karrada: 'Karrada',
              abuNuwas: 'Abu Nuwas St.',
              tigris: 'Tigris River',
              bridge: 'Jadriya Bridge',
          },
);

function markerLabel(garage: Garage): string {
    return garage.spots === 'full'
        ? locale.value === 'ar'
            ? 'ممتلئ'
            : 'Full'
        : `P ${n(garage.spots)}`;
}
</script>

<template>
    <div
        class="relative isolate overflow-hidden rounded-[14px] bg-site-map-land"
        role="img"
        :aria-label="t('site.map.label')"
    >
        <svg
            class="absolute inset-0 -z-10 size-full"
            viewBox="0 0 560 330"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
        >
            <!-- blocks -->
            <rect
                x="380"
                y="20"
                width="150"
                height="90"
                rx="6"
                fill="#fdfbf3"
            />
            <rect
                x="330"
                y="200"
                width="200"
                height="110"
                rx="6"
                fill="#fdfbf3"
            />
            <rect x="30" y="20" width="120" height="70" rx="6" fill="#e3eedc" />
            <!-- the Tigris -->
            <path
                d="M-20 120 C 80 110, 120 170, 190 200 S 300 250, 330 340 L 250 360 C 230 290, 170 260, 110 240 S 10 190, -20 190 Z"
                fill="#bcdce0"
            />
            <!-- main roads -->
            <g
                stroke="#ffffff"
                stroke-width="14"
                stroke-linecap="round"
                fill="none"
            >
                <path d="M200 -10 L 330 340" />
                <path d="M-10 60 L 580 170" />
                <path d="M120 340 L 420 -10" />
            </g>
            <g
                stroke="#ffffff"
                stroke-width="6"
                stroke-linecap="round"
                fill="none"
            >
                <path d="M380 110 L 560 60" />
                <path d="M40 300 L 260 250" />
            </g>
            <!-- bridge -->
            <path d="M60 290 L 200 170" stroke="#d9dcd5" stroke-width="10" />
            <!-- labels -->
            <g
                fill="#8a96a3"
                font-family="Tajawal, sans-serif"
                font-weight="700"
                text-anchor="middle"
            >
                <text x="455" y="88" font-size="17">
                    {{ districts.karrada }}
                </text>
                <text x="120" y="112" font-size="13">
                    {{ districts.abuNuwas }}
                </text>
                <text x="75" y="172" font-size="14" fill="#6f98a0">
                    {{ districts.tigris }}
                </text>
                <text x="250" y="262" font-size="12">
                    {{ districts.bridge }}
                </text>
            </g>
        </svg>

        <!-- you are here -->
        <span
            v-if="showUser"
            class="absolute size-4 -translate-1/2 rounded-full border-[3px] border-white bg-[#3589c9] shadow-[0_0_0_8px_rgb(53_137_201/0.18)]"
            style="left: 50%; top: 62%"
            aria-hidden="true"
        />

        <!-- markers -->
        <component
            :is="selectable ? 'button' : 'span'"
            v-for="garage in garages"
            :key="garage.id"
            :type="selectable ? 'button' : undefined"
            class="absolute flex h-[34px] -translate-1/2 items-center rounded-[10px] px-3 text-[15px] font-extrabold whitespace-nowrap shadow-md transition-transform"
            :class="[
                garage.spots === 'full'
                    ? 'bg-[#7e8b9d] text-white'
                    : garage.spots < 10
                      ? 'bg-[#94610c] text-white'
                      : 'bg-site-green text-white',
                selectable && 'hover:scale-105',
                garage.id === selectedId && 'scale-110 ring-4 ring-site-mint',
            ]"
            :style="{ left: `${garage.map.x}%`, top: `${garage.map.y}%` }"
            :aria-label="selectable ? tl(garage.name) : undefined"
            :aria-pressed="selectable ? garage.id === selectedId : undefined"
            dir="ltr"
            @click="selectable && $emit('select', garage.id)"
        >
            {{ markerLabel(garage) }}
        </component>

        <!-- selected / featured garage label -->
        <span
            v-if="selected"
            class="pointer-events-none absolute flex -translate-x-1/2 items-center gap-1.5 rounded-chip bg-white px-2.5 py-1.5 text-sm font-bold whitespace-nowrap text-site-ink shadow-md"
            :style="{
                left: `${selected.map.x}%`,
                top: `calc(${selected.map.y}% + 24px)`,
            }"
        >
            <span
                class="size-2 rounded-full bg-site-green"
                aria-hidden="true"
            />
            {{ tl(selected.name) }}
        </span>

        <slot />
    </div>
</template>
