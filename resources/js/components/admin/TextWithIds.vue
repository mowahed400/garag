<script setup lang="ts">
import { computed } from 'vue';

/**
 * Renders text so record IDs from the design (VI-00631, PAY-07942, ST-0711,
 * U-10428…) never break at the hyphen and keep left-to-right order inside
 * Arabic text.
 */
const props = defineProps<{ text: string | number }>();

const ID = /([A-Z]{1,4}-\d{2,})/;

const parts = computed(() =>
    String(props.text)
        .split(ID)
        .filter(Boolean)
        .map((part) => ({ part, isId: ID.test(part) })),
);
</script>

<template>
    <template v-for="(piece, index) in parts" :key="index">
        <bdi v-if="piece.isId" dir="ltr" class="whitespace-nowrap">{{
            piece.part
        }}</bdi>
        <template v-else>{{ piece.part }}</template>
    </template>
</template>
