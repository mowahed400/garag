import { router, usePage } from '@inertiajs/vue3';
import { computed } from 'vue';
import { update as updateLocale } from '@/routes/locale';
import ar from './ar';
import en from './en';

export type Locale = 'ar' | 'en';
export type TranslationKey = keyof typeof ar;

const dictionaries: Record<Locale, Record<TranslationKey, string>> = { ar, en };

// Arabic uses Arabic-Indic digits (٠١٢٣…); English uses Western digits.
const intlLocales: Record<Locale, string> = {
    ar: 'ar-IQ-u-nu-arab',
    en: 'en-US',
};

export function useI18n() {
    const page = usePage();
    const locale = computed<Locale>(() => page.props.locale ?? 'ar');
    const dir = computed(() => page.props.dir ?? 'rtl');

    /** Translate a key, replacing `:name` placeholders with params. */
    function t(
        key: TranslationKey,
        params: Record<string, string | number> = {},
    ): string {
        let text = dictionaries[locale.value][key] ?? ar[key] ?? key;

        for (const [name, value] of Object.entries(params)) {
            text = text.replaceAll(
                `:${name}`,
                typeof value === 'number' ? n(value) : value,
            );
        }

        return text;
    }

    /** Format a number with the locale's digits and grouping. */
    function n(value: number, options: Intl.NumberFormatOptions = {}): string {
        return new Intl.NumberFormat(intlLocales[locale.value], options).format(
            value,
        );
    }

    /** Format an amount in Iraqi dinar, e.g. "١٢٬٥٠٠ د.ع" / "12,500 IQD". */
    function money(value: number): string {
        return `${n(value)} ${t('currency.iqd')}`;
    }

    function setLocale(next: Locale): void {
        router.put(updateLocale().url, { locale: next }, { preserveScroll: true });
    }

    return { locale, dir, t, n, money, setLocale };
}
