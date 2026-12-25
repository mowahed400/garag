<script setup lang="ts">
import { Link } from '@inertiajs/vue3';
import { storeToRefs } from 'pinia';
import { computed } from 'vue';
import { useCurrentUrl } from '@/composables/useCurrentUrl';
import { useSiteI18n } from '@/i18n/site';
import { garageLogin, garageRegister, siteNav } from '@/navigation/site';
import type { SiteLink } from '@/navigation/site';
import { useSiteUiStore } from '@/stores/siteUi';
import LocaleSwitch from './LocaleSwitch.vue';
import SiteButton from './SiteButton.vue';
import SiteIcon from './SiteIcon.vue';
import SiteLogo from './SiteLogo.vue';

/**
 * Main navigation (Figma 12:43). Desktop (xl+): logo · links · account
 * buttons in one row, as in the 1440 frame. Smaller screens: logo + menu
 * button opening a drawer (state in the siteUi store).
 */
const { t } = useSiteI18n();
const { isCurrentUrl, isCurrentOrParentUrl } = useCurrentUrl();
const ui = useSiteUiStore();
const { menuOpen } = storeToRefs(ui);

const onRegister = computed(() => isCurrentUrl(garageRegister()));
const onLogin = computed(() => isCurrentUrl(garageLogin()));

const isActive = (link: SiteLink): boolean =>
    link.activePrefix
        ? isCurrentOrParentUrl(link.activePrefix)
        : isCurrentUrl(link.href);
</script>

<template>
    <header class="sticky top-0 z-40 border-b border-site-line bg-white">
        <div
            class="site-container flex h-[69px] items-center justify-between gap-4"
        >
            <SiteLogo />

            <nav
                class="hidden items-center gap-[14px] xl:flex"
                :aria-label="t('site.nav.menu')"
            >
                <Link
                    v-for="link in siteNav"
                    :key="link.label"
                    :href="link.href"
                    class="rounded-chip px-[9px] py-[7px] text-base leading-[1.32] font-bold transition-colors"
                    :class="
                        isActive(link)
                            ? 'bg-site-green-soft text-site-green'
                            : 'text-site-ink hover:bg-site-surface'
                    "
                    :aria-current="isActive(link) ? 'page' : undefined"
                >
                    {{ t(link.label) }}
                </Link>
            </nav>

            <div class="flex items-center gap-[9px]">
                <LocaleSwitch class="hidden sm:inline-flex" />
                <SiteButton
                    :href="garageRegister()"
                    :variant="onRegister ? 'soft' : 'primary'"
                    class="hidden sm:inline-flex"
                >
                    {{ t('site.nav.register') }}
                </SiteButton>
                <SiteButton
                    :href="garageLogin()"
                    :variant="onLogin ? 'soft' : 'outline'"
                    class="hidden sm:inline-flex"
                >
                    {{ t('site.nav.garageLogin') }}
                </SiteButton>
                <button
                    type="button"
                    class="grid size-[43px] place-items-center rounded-control border border-site-line text-site-ink xl:hidden"
                    :aria-label="
                        menuOpen ? t('site.nav.close') : t('site.nav.menu')
                    "
                    :aria-expanded="menuOpen"
                    aria-controls="site-menu"
                    @click="ui.toggleMenu()"
                >
                    <SiteIcon :name="menuOpen ? 'close' : 'menu'" />
                </button>
            </div>
        </div>

        <!-- Mobile / tablet drawer -->
        <Transition
            enter-from-class="opacity-0 -translate-y-2"
            leave-to-class="opacity-0 -translate-y-2"
            enter-active-class="transition duration-150"
            leave-active-class="transition duration-150"
        >
            <div
                v-if="menuOpen"
                id="site-menu"
                class="absolute inset-x-0 top-full border-b border-site-line bg-white shadow-lg xl:hidden"
            >
                <nav class="site-container flex flex-col gap-1 py-4">
                    <Link
                        v-for="link in siteNav"
                        :key="link.label"
                        :href="link.href"
                        class="rounded-chip px-3 py-2.5 text-[17px] font-bold"
                        :class="
                            isActive(link)
                                ? 'bg-site-green-soft text-site-green'
                                : 'text-site-ink hover:bg-site-surface'
                        "
                        :aria-current="isActive(link) ? 'page' : undefined"
                    >
                        {{ t(link.label) }}
                    </Link>
                    <div
                        class="mt-3 grid grid-cols-2 gap-2 border-t border-site-line pt-4 sm:hidden"
                    >
                        <SiteButton :href="garageRegister()" block>
                            {{ t('site.nav.register') }}
                        </SiteButton>
                        <SiteButton
                            :href="garageLogin()"
                            variant="outline"
                            block
                        >
                            {{ t('site.nav.garageLogin') }}
                        </SiteButton>
                        <LocaleSwitch class="col-span-2 justify-center" />
                    </div>
                </nav>
            </div>
        </Transition>
    </header>

    <!-- Click-away backdrop for the drawer -->
    <div
        v-if="menuOpen"
        class="fixed inset-0 z-30 bg-site-night/20 xl:hidden"
        aria-hidden="true"
        @click="ui.closeMenu()"
    />
</template>
