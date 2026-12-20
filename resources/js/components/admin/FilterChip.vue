<script setup lang="ts">
withDefaults(
    defineProps<{
        label: string;
        /** Shows the design's "▾" dropdown marker. */
        dropdown?: boolean;
        active?: boolean;
    }>(),
    { dropdown: false, active: false },
);
</script>

<template>
    <!-- Static filter control: the design has no filter behaviour. -->
    <button
        type="button"
        :class="[
            'rounded-control px-[15px] py-[9px] text-control font-bold whitespace-nowrap text-ink',
            active ? 'bg-brand-soft' : 'border border-line bg-white',
        ]"
    >
        {{ label }}<template v-if="dropdown"> ▾</template>
    </button>
</template>
