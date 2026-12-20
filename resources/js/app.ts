import { createInertiaApp, router } from '@inertiajs/vue3';
import { createPinia } from 'pinia';
import AdminLayout from '@/layouts/AdminLayout.vue';
import AppLayout from '@/layouts/AppLayout.vue';
import AuthLayout from '@/layouts/AuthLayout.vue';
import SettingsLayout from '@/layouts/settings/Layout.vue';
import SiteLayout from '@/layouts/SiteLayout.vue';
import { initializeFlashToast } from '@/lib/flashToast';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

void createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    layout: (name) => {
        switch (true) {
            case name.startsWith('auth/'):
                return AuthLayout;
            case name.startsWith('admin/'):
                return AdminLayout;
            case name.startsWith('site/'):
                return SiteLayout;
            case name.startsWith('settings/'):
                return [AppLayout, SettingsLayout];
            default:
                return AppLayout;
        }
    },
    withApp: (app) => {
        app.use(createPinia());

        app.directive('focus', {
            mounted: (el: HTMLElement, shouldFocus) => {
                if (shouldFocus.value !== false) {
                    el.focus();
                }
            },
        });
    },
    progress: {
        color: '#4B5563',
    },
});

// This will listen for flash toast data from the server...
initializeFlashToast();

// Keep <html lang/dir> in sync when the language switch changes the locale
// without a full page load (Blade only sets them on the first visit).
// `navigate` covers GET visits and back/forward; the language switch is a
// PUT, which only fires `success`.
function syncHtmlLocale(page: { props: { locale: string; dir: string } }) {
    document.documentElement.lang = page.props.locale;
    document.documentElement.dir = page.props.dir;
}
router.on('navigate', (event) => syncHtmlLocale(event.detail.page));
router.on('success', (event) => syncHtmlLocale(event.detail.page));
