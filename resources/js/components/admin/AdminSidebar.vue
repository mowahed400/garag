<script setup lang="ts">
import { Link, router } from '@inertiajs/vue3';
import AppIcon from '@/components/admin/AppIcon.vue';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useCurrentUrl } from '@/composables/useCurrentUrl';
import { useI18n } from '@/i18n';
import type { AdminNavItem } from '@/navigation/admin';
import { adminNav } from '@/navigation/admin';
import { dashboard, logout } from '@/routes';

const { t, dir } = useI18n();
const { currentUrl } = useCurrentUrl();

function isActive(item: AdminNavItem): boolean {
    const prefixes = [item.href.url, ...(item.matches ?? [])];

    return prefixes.some(
        (prefix) =>
            currentUrl.value === prefix ||
            currentUrl.value.startsWith(`${prefix}/`),
    );
}

function signOut(): void {
    router.flushAll();
    router.post(logout().url);
}
</script>

<template>
    <!-- التنقل الرئيسي (Figma 27:4405) -->
    <aside
        class="sticky top-0 flex h-screen w-[242px] shrink-0 flex-col gap-3 overflow-y-auto border-e border-line bg-white p-4"
        :aria-label="t('shell.mainNav')"
    >
        <!-- رأس القائمة -->
        <Link
            :href="dashboard()"
            class="flex items-center gap-2.5 self-start p-1"
        >
            <span class="flex rounded-info bg-brand-soft p-[9px]">
                <AppIcon name="parking" />
            </span>
            <span class="flex flex-col items-start whitespace-nowrap">
                <span class="text-logo font-extrabold text-ink">
                    {{ t('app.name') }}
                </span>
                <span class="text-tag font-bold text-brand" dir="ltr">
                    {{ t('app.tagline') }}
                </span>
            </span>
        </Link>

        <nav
            v-for="group in adminNav"
            :key="group.label"
            class="flex flex-col gap-0.5"
        >
            <p class="text-caption leading-[17px] font-bold text-ink-muted">
                {{ t(group.label) }}
            </p>
            <Link
                v-for="item in group.items"
                :key="item.label"
                :href="item.href"
                :class="[
                    'flex items-center gap-[9px] rounded-chip px-[9px] py-1.5 text-label transition-colors',
                    isActive(item)
                        ? 'bg-brand-soft font-extrabold text-brand'
                        : 'font-medium text-ink hover:bg-canvas',
                ]"
                :aria-current="isActive(item) ? 'page' : undefined"
            >
                <AppIcon :name="item.icon" />
                <span class="min-w-0 flex-1">{{ t(item.label) }}</span>
            </Link>
        </nav>

        <!-- حساب الإدارة -->
        <DropdownMenu :dir="dir">
            <DropdownMenuTrigger
                class="flex w-full flex-col items-start gap-[3px] rounded-control bg-canvas p-2.5 text-start"
            >
                <span class="text-label font-bold text-ink">
                    {{ t('shell.adminName') }}
                </span>
                <span
                    class="text-caption leading-[17px] font-medium text-ink-muted"
                >
                    {{ t('shell.adminScope') }}
                </span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" class="w-[208px]">
                <DropdownMenuItem
                    class="text-label font-bold text-ink"
                    @select="signOut"
                >
                    {{ t('shell.logout') }}
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    </aside>
</template>
