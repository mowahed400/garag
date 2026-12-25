import { router, usePage } from '@inertiajs/vue3';
import { computed } from 'vue';
import { update as updateLocale } from '@/routes/site/locale';

/**
 * Texts of the public website. The wording comes from the server for the
 * visitor's language or dialect (resources/site-copy + dashboard edits), so
 * only the keys are known here.
 */
export type SiteKey = keyof typeof import('../../site-copy/ar.json');

/** Keys with one text per plural form, e.g. `site.explore.count`. */
export type SitePluralKey = SiteKey extends infer Key
    ? Key extends `${infer Base}.other`
        ? Base
        : never
    : never;

export function useSiteI18n() {
    const page = usePage();
    const locale = computed(() => page.props.locale);
    const dir = computed(() => page.props.dir);
    const site = computed(() => page.props.site);
    const locales = computed(() => site.value?.locales ?? []);

    function fill(text: string, params: Record<string, string | number>) {
        return text.replace(/:([A-Za-z]+)/g, (match, name: string) => {
            const value = params[name];

            if (value === undefined) {
                return match;
            }

            return typeof value === 'number' ? n(value) : value;
        });
    }

    /** Text of a key, replacing `:name` placeholders with params. */
    function t(
        key: SiteKey,
        params: Record<string, string | number> = {},
    ): string {
        return fill(site.value?.copy[key] ?? key, params);
    }

    /** Text for a number, in the plural form the language uses for it. */
    function tn(key: SitePluralKey, count: number): string {
        const copy: Record<string, string> = site.value?.copy ?? {};
        const form = new Intl.PluralRules(locale.value).select(count);

        return fill(copy[`${key}.${form}`] ?? copy[`${key}.other`] ?? key, {
            count,
        });
    }

    /** Format a number with the locale's digits and grouping. */
    function n(value: number, options: Intl.NumberFormatOptions = {}): string {
        return new Intl.NumberFormat(locale.value, {
            numberingSystem: site.value?.digits,
            ...options,
        }).format(value);
    }

    function setLocale(next: string): void {
        router.put(
            updateLocale().url,
            { locale: next },
            { preserveScroll: true, preserveState: true },
        );
    }

    return { locale, dir, locales, t, tn, n, setLocale };
}
