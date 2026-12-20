<script setup lang="ts">
/**
 * Illustrative map preview (Figma 33:2079): the same illustrative street map on
 * every garage profile, redrawn as SVG from the frame export so the label
 * can be translated. Not a real map: no coordinates.
 */
defineProps<{ label: string }>();

const cols: [number, number][] = [
    [0, 18],
    [28, 70],
    [127, 58],
    [196, 57],
    [270, 73],
];
const rows: [number, number][] = [
    [0, 23],
    [31, 26],
    [72, 36],
    [121, 28],
];
const darkBlocks: [number, number, number, number][] = [
    [138, 34, 37, 14],
    [275, 38, 54, 14],
    [43, 79, 44, 21],
    [201, 80, 40, 8],
    [136, 83, 39, 5],
];
</script>

<template>
    <div
        class="relative aspect-[343/149] w-full overflow-hidden rounded-chip bg-white"
        role="img"
        :aria-label="label"
    >
        <svg
            viewBox="0 0 343 149"
            class="absolute inset-0 size-full"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
        >
            <rect width="343" height="149" fill="#fafbff" />
            <template v-for="([x, w], ci) in cols" :key="ci">
                <rect
                    v-for="([y, h], ri) in rows"
                    :key="ri"
                    :x="x"
                    :y="y"
                    :width="w"
                    :height="h"
                    fill="#e9eee8"
                />
            </template>
            <rect
                v-for="([x, y, w, h], i) in darkBlocks"
                :key="`d${i}`"
                :x="x"
                :y="y"
                :width="w"
                :height="h"
                fill="#dce4da"
            />
            <path d="M0 119 Q 52 124 99 149 H0 Z" fill="#d5e9f5" />
            <rect
                x="93"
                y="60.5"
                width="160"
                height="7"
                rx="3.5"
                fill="#c4b2f3"
            />
            <circle cx="169" cy="60" r="16" fill="#eeeafe" />
            <path
                d="M169 50.5c-3.6 0-6.5 2.9-6.5 6.5 0 4.6 6.5 11 6.5 11s6.5-6.4 6.5-11c0-3.6-2.9-6.5-6.5-6.5Z"
                fill="#593ad1"
            />
            <circle cx="169" cy="57" r="2.4" fill="#fff" />
        </svg>
        <span
            class="absolute top-[59%] left-1/2 -translate-x-1/2 rounded-chip bg-white px-2 py-[5px] text-label font-medium whitespace-nowrap text-ink"
        >
            {{ label }}
        </span>
    </div>
</template>
