<script setup lang="ts">
import { computed } from 'vue';

/**
 * A radio or checkbox option row (Add garage: garage contract, site type,
 * equipment and services). Indicator at the start, label after it; the row turns
 * brand-soft when checked. Radios bind a string model and compare it with
 * `value`; checkboxes bind a boolean.
 */
const props = withDefaults(
    defineProps<{
        type?: 'radio' | 'checkbox';
        label: string;
        /** Radio value; also the input name's group via `name`. */
        value?: string;
        name?: string;
        /** 30px rows (garage contract) instead of 40px. */
        compact?: boolean;
        /** Checked rows turn brand-soft (off in the add-fuel-station form). */
        highlight?: boolean;
    }>(),
    { type: 'radio', compact: false, highlight: true },
);

const model = defineModel<string | boolean>();

const checked = computed(() =>
    props.type === 'checkbox'
        ? model.value === true
        : model.value === props.value,
);

function onChange(event: Event) {
    const input = event.target as HTMLInputElement;
    model.value = props.type === 'checkbox' ? input.checked : props.value;
}
</script>

<template>
    <label
        :class="[
            'flex cursor-pointer items-center gap-2.5 rounded-chip px-2.5 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand/40',
            compact ? 'py-1' : 'py-[9px]',
            checked && highlight
                ? 'bg-brand-soft'
                : 'bg-canvas hover:bg-line/50',
        ]"
    >
        <input
            :type="type"
            :name="name"
            :value="value"
            :checked="checked"
            class="sr-only"
            @change="onChange"
        />
        <span
            v-if="type === 'radio'"
            :class="[
                'grid size-[18px] shrink-0 place-items-center rounded-full border-[1.5px] bg-white',
                checked ? 'border-brand' : 'border-ink-muted',
            ]"
            aria-hidden="true"
        >
            <span v-if="checked" class="size-2.5 rounded-full bg-brand" />
        </span>
        <span
            v-else
            :class="[
                'grid size-[18px] shrink-0 place-items-center rounded-[4px] border-[1.5px]',
                checked
                    ? 'border-brand bg-brand text-white'
                    : 'border-ink-muted bg-white',
            ]"
            aria-hidden="true"
        >
            <svg
                v-if="checked"
                viewBox="0 0 12 12"
                class="size-3"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
            >
                <path d="M2.5 6.2 5 8.5l4.5-5" />
            </svg>
        </span>
        <span class="min-w-0 flex-1 text-body font-medium text-ink">
            {{ label }}
        </span>
    </label>
</template>
