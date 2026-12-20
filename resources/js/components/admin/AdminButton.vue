<script setup lang="ts">
import { Link } from '@inertiajs/vue3';
import type { InertiaLinkProps } from '@inertiajs/vue3';
import { computed } from 'vue';
import { cn } from '@/lib/utils';

const props = withDefaults(
    defineProps<{
        variant?: 'primary' | 'secondary' | 'soft';
        href?: InertiaLinkProps['href'];
        type?: 'button' | 'submit';
        /**
         * The design shows the button but has no screen behind it
         * (e.g. Add entity). It keeps its look but does nothing.
         */
        inactive?: boolean;
        disabled?: boolean;
        class?: string;
    }>(),
    { variant: 'primary', type: 'button' },
);

const classes = computed(() =>
    cn(
        'inline-flex shrink-0 items-center justify-center gap-2 rounded-control px-[15px] py-[9px] text-control font-bold whitespace-nowrap transition-colors',
        {
            primary: 'bg-brand text-white hover:bg-brand/90',
            secondary: 'border border-line bg-white text-ink hover:bg-canvas',
            soft: 'bg-brand-soft text-brand hover:bg-brand-soft/70',
        }[props.variant],
        (props.inactive || props.disabled) && 'cursor-not-allowed',
        props.disabled && 'opacity-60',
        props.class,
    ),
);
</script>

<template>
    <Link v-if="href && !inactive && !disabled" :href="href" :class="classes">
        <slot />
    </Link>
    <button
        v-else
        :type="type"
        :class="classes"
        :disabled="disabled"
        :aria-disabled="inactive || undefined"
        @click="inactive && $event.preventDefault()"
    >
        <slot />
    </button>
</template>
