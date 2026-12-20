<script setup lang="ts">
import { Menu } from '@lucide/vue';
import AppIcon from '@/components/admin/AppIcon.vue';
import type { BreadcrumbPart } from '@/layouts/AdminLayout.vue';
import { useI18n } from '@/i18n';

defineProps<{ breadcrumbs: BreadcrumbPart[] }>();
defineEmits<{ openNav: [] }>();

const { t, tl, locale, setLocale } = useI18n();

function label(part: BreadcrumbPart): string {
    return typeof part === 'string' ? t(part) : tl(part);
}
</script>

<template>
    <!-- Top bar -->
    <header
        class="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-3 bg-white px-4 sm:px-7 lg:static"
    >
        <!-- Menu button below lg (no menu icon in the design set; lucide, same stroke style) -->
        <button
            type="button"
            class="flex rounded-chip bg-canvas p-2 text-icon lg:hidden"
            :aria-label="t('shell.mainNav')"
            @click="$emit('openNav')"
        >
            <Menu class="size-6" :stroke-width="1.7" />
        </button>

        <p
            class="min-w-0 flex-1 truncate text-label font-bold whitespace-pre text-ink-muted"
        >
            {{ [t('shell.root'), ...breadcrumbs.map(label)].join('  /  ') }}
        </p>

        <!-- Global search -->
        <label
            class="hidden items-center gap-3 rounded-chip bg-canvas p-2 text-label font-medium text-ink-muted md:flex"
        >
            <AppIcon name="search" />
            <input
                type="search"
                :placeholder="t('shell.search')"
                class="[field-sizing:content] min-w-[90px] bg-transparent text-ink outline-none placeholder:text-ink-muted"
            />
        </label>

        <!-- Language switch (not in the design; styled like the search box) -->
        <button
            type="button"
            class="rounded-chip bg-canvas px-3 py-2.5 text-label font-bold text-ink-muted hover:text-ink"
            :lang="locale === 'ar' ? 'en' : 'ar'"
            @click="setLocale(locale === 'ar' ? 'en' : 'ar')"
        >
            {{ t('locale.switch') }}
        </button>

        <!-- Notifications -->
        <button
            type="button"
            class="flex rounded-chip bg-brand-soft p-2"
            :aria-label="t('shell.notifications')"
        >
            <AppIcon name="bell" />
        </button>
    </header>
</template>
