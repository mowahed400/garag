<script setup lang="ts">
import { Link } from '@inertiajs/vue3';
import type { InertiaLinkProps } from '@inertiajs/vue3';
import { Spinner } from '@/components/ui/spinner';

defineProps<{
    href?: InertiaLinkProps['href'];
    processing?: boolean;
}>();

const classes =
    'flex w-full items-center justify-center gap-2 rounded-cta bg-brand p-3 text-body font-bold text-white transition-colors hover:bg-brand/90 disabled:opacity-70';
</script>

<template>
    <Link v-if="href" :href="href" :class="classes"><slot /></Link>
    <button v-else type="submit" :class="classes" :disabled="processing">
        <Spinner v-if="processing" />
        <slot />
    </button>
</template>
