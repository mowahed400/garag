<script setup lang="ts">
defineProps<{ placeholder: string }>();
const model = defineModel<string>({ default: '' });
</script>

<template>
    <input
        v-model="model"
        type="search"
        :placeholder="placeholder"
        class="[field-sizing:content] rounded-control border border-line bg-white px-[15px] py-[9px] text-control font-bold text-ink outline-none placeholder:text-ink focus:border-brand"
    />
</template>
