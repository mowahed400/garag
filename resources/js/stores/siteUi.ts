import { router } from '@inertiajs/vue3';
import { defineStore } from 'pinia';
import { ref } from 'vue';

/** UI state shared by the Mawqif website shell (header drawer). */
export const useSiteUiStore = defineStore('siteUi', () => {
    const menuOpen = ref(false);

    function openMenu(): void {
        menuOpen.value = true;
    }

    function closeMenu(): void {
        menuOpen.value = false;
    }

    function toggleMenu(): void {
        menuOpen.value = !menuOpen.value;
    }

    // Any page visit closes the mobile drawer.
    router.on('navigate', closeMenu);

    return { menuOpen, openMenu, closeMenu, toggleMenu };
});
