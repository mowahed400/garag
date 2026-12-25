import { router, usePage } from '@inertiajs/vue3';
import { computed } from 'vue';
import { update as updateLocale } from '@/routes/locale';
import adminAr from './ar';
import adminEn from './en';
import operationsAr from './operations/ar';
import operationsEn from './operations/en';
import workflowsAr from './workflows/ar';
import workflowsEn from './workflows/en';
import financeAr from './finance/ar';
import financeEn from './finance/en';
import transfersAr from './transfers/ar';
import transfersEn from './transfers/en';
import websiteAr from './website/ar';
import websiteEn from './website/en';

// Dashboard copy, one key space. The public website has its own texts, managed
// in the dashboard (see i18n/site.ts).
const ar = {
    ...adminAr,
    ...websiteAr,
    ...financeAr,
    ...transfersAr,
    ...operationsAr,
    ...workflowsAr,
};
const en = {
    ...adminEn,
    ...websiteEn,
    ...financeEn,
    ...transfersEn,
    ...operationsEn,
    ...workflowsEn,
};

export type Locale = 'ar' | 'en';
export type TranslationKey = keyof typeof ar;

/** A piece of mock/content text in both languages. */
export type Localized = { ar: string; en: string };

const dictionaries: Record<Locale, Record<TranslationKey, string>> = { ar, en };

// Arabic uses Arabic-Indic digits; English uses Western digits.
const intlLocales: Record<Locale, string> = {
    ar: 'ar-IQ-u-nu-arab',
    en: 'en-US',
};

export function useI18n() {
    const page = usePage();
    const locale = computed<Locale>(() =>
        page.props.locale === 'en' ? 'en' : 'ar',
    );
    const dir = computed(() => page.props.dir ?? 'rtl');

    /** Translate a key, replacing `:name` placeholders with params. */
    function t(
        key: TranslationKey,
        params: Record<string, string | number> = {},
    ): string {
        const text = dictionaries[locale.value][key] ?? ar[key] ?? key;

        // One pass over whole placeholder names, so :to never eats :total.
        return text.replace(/:([A-Za-z]+)/g, (match, name: string) => {
            const value = params[name];

            if (value === undefined) {
                return match;
            }

            return typeof value === 'number' ? n(value) : value;
        });
    }

    /** Format a number with the locale's digits and grouping. */
    function n(value: number, options: Intl.NumberFormatOptions = {}): string {
        return new Intl.NumberFormat(intlLocales[locale.value], options).format(
            value,
        );
    }

    /** Format an Iraqi dinar amount with localized digits and currency. */
    function money(value: number): string {
        return `${n(value)} ${t('currency.iqd')}`;
    }

    /**
     * Format a date. Arabic uses the Iraqi month names from the design
     * (e.g. May 24, 2025, localized).
     */
    function date(
        value: string | Date,
        options: Intl.DateTimeFormatOptions = {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        },
    ): string {
        return new Intl.DateTimeFormat(
            intlLocales[locale.value],
            options,
        ).format(typeof value === 'string' ? new Date(value) : value);
    }

    /** "07:00" → 24-hour time with the locale's digits (Arabic-Indic in ar). */
    function time(hhmm: string): string {
        return hhmm.replace(/\d/g, (digit) => n(Number(digit)));
    }

    /** Pick the current language from a bilingual value. */
    function tl(value: Localized | string): string {
        return typeof value === 'string' ? value : value[locale.value];
    }

    function setLocale(next: Locale): void {
        router.put(
            updateLocale().url,
            { locale: next },
            { preserveScroll: true },
        );
    }

    return { locale, dir, t, n, money, date, time, tl, setLocale };
}
