<script setup lang="ts">
import AppIcon from '@/components/admin/AppIcon.vue';

withDefaults(defineProps<{ placeholder: string; icon?: boolean }>(), {
    icon: false,
});
const model = defineModel<string>({ default: '' });
</script>

<template>
    <label
        class="flex items-center gap-2 rounded-control border border-line bg-white px-[15px] py-[7px] focus-within:border-brand"
    >
        <AppIcon v-if="icon" name="search" />
        <input
            v-model="model"
            type="search"
            :placeholder="placeholder"
            class="[field-sizing:content] h-6 min-w-24 bg-transparent py-0.5 text-control font-bold text-ink outline-none placeholder:text-ink"
        />
    </label>
</template>
