<script setup lang="ts">
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { computed } from 'vue';
import { useSiteI18n } from '@/i18n/site';
import { cn } from '@/lib/utils';
import SiteIcon from './SiteIcon.vue';

/**
 * Language and dialect menu (not in the design). The choices are the visible
 * locales of the dashboard; with a single one there is nothing to switch.
 */
const props = withDefaults(
    defineProps<{ tone?: 'light' | 'dark'; class?: string }>(),
    { tone: 'light' },
);

const { t, locale, dir, locales, setLocale } = useSiteI18n();

const current = computed(
    () => locales.value.find((item) => item.code === locale.value)?.label,
);
</script>

<template>
    <DropdownMenu v-if="locales.length > 1" :dir="dir" :modal="false">
        <DropdownMenuTrigger
            :class="
                cn(
                    'inline-flex h-[43px] items-center gap-1.5 rounded-control px-3 text-[15px] font-bold whitespace-nowrap transition-colors',
                    tone === 'light'
                        ? 'text-site-muted hover:bg-site-surface hover:text-site-ink'
                        : 'text-site-night-fg hover:bg-white/10 hover:text-white',
                    props.class,
                )
            "
            :aria-label="`${t('site.locale.choose')}: ${current ?? locale}`"
        >
            <SiteIcon name="globe" :size="17" />
            {{ current ?? locale }}
        </DropdownMenuTrigger>
        <DropdownMenuContent
            class="min-w-44 rounded-control border-site-line bg-white p-1.5 font-sans text-site-ink"
        >
            <DropdownMenuRadioGroup
                :model-value="locale"
                @update:model-value="setLocale(String($event))"
            >
                <DropdownMenuRadioItem
                    v-for="item in locales"
                    :key="item.code"
                    :value="item.code"
                    :lang="item.code"
                    class="cursor-pointer rounded-chip py-2 text-[15px] font-bold focus:bg-site-green-soft focus:text-site-green"
                >
                    {{ item.label }}
                </DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
        </DropdownMenuContent>
    </DropdownMenu>
</template>
