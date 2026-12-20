<script setup lang="ts">
import { Link } from '@inertiajs/vue3';
import type { InertiaLinkProps } from '@inertiajs/vue3';
import { Spinner } from '@/components/ui/spinner';

const props = defineProps<{
    href?: InertiaLinkProps['href'];
    processing?: boolean;
    /** Secondary: white with a border (not in the design; used for demo login). */
    variant?: 'primary' | 'secondary';
}>();

const classes = [
    'flex w-full items-center justify-center gap-2 rounded-cta p-3 text-body font-bold transition-colors disabled:opacity-70',
    props.variant === 'secondary'
        ? 'border border-line bg-white text-ink hover:bg-canvas'
        : 'bg-brand text-white hover:bg-brand/90',
];
</script>

<template>
    <Link v-if="href" :href="href" :class="classes"><slot /></Link>
    <button v-else type="submit" :class="classes" :disabled="processing">
        <Spinner v-if="processing" />
        <slot />
    </button>
</template>
