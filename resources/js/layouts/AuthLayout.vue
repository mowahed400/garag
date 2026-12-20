<script setup lang="ts">
import { computed } from 'vue';
import type { TranslationKey } from '@/i18n';
import { useI18n } from '@/i18n';
import AuthBrandLayout from '@/layouts/auth/AuthBrandLayout.vue';

/**
 * Layout of every auth page. Pages pass translation keys (static
 * `defineOptions({ layout: { title: 'auth.login.title' } })` or
 * `setLayoutProps`) so the copy follows the language switch.
 */
const props = defineProps<{
    title?: TranslationKey;
    description?: TranslationKey;
    /** Line under the form; defaults to "وصول مخصّص للمسؤولين المخوّلين فقط." */
    footnote?: TranslationKey;
}>();

const { t } = useI18n();

const title = computed(() => (props.title ? t(props.title) : undefined));
const description = computed(() =>
    props.description ? t(props.description) : undefined,
);
const footnote = computed(() => t(props.footnote ?? 'auth.restricted'));
</script>

<template>
    <AuthBrandLayout
        :title="title"
        :description="description"
        :footnote="footnote"
    >
        <slot />
    </AuthBrandLayout>
</template>
