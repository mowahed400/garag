import { reactive, ref } from 'vue';
import type { TranslationKey } from '@/i18n';

/**
 * Front-end only form state for the website's static garage portal forms:
 * nothing is sent to the server. `rules` return a translation key when a
 * field is invalid.
 */
export function useDemoForm<T extends Record<string, string | boolean>>(
    initial: T,
    rules: Partial<
        Record<keyof T, (value: T[keyof T], form: T) => TranslationKey | null>
    >,
) {
    const fields = reactive({ ...initial }) as T;
    const errors = reactive({}) as Partial<Record<keyof T, TranslationKey>>;
    const submitted = ref(false);

    function validate(): boolean {
        for (const key of Object.keys(rules) as (keyof T)[]) {
            const error = rules[key]?.(fields[key], fields) ?? null;

            if (error) {
                errors[key] = error;
            } else {
                delete errors[key];
            }
        }

        return Object.keys(errors).length === 0;
    }

    /** Validates; on success marks the form submitted and resets it. */
    function submit(): boolean {
        submitted.value = false;

        if (!validate()) {
            return false;
        }

        Object.assign(fields, initial);
        submitted.value = true;

        return true;
    }

    return { fields, errors, submitted, submit };
}

/** Arabic-Indic → Western digits, spaces removed (phone numbers). */
export function normalizeDigits(value: string): string {
    return value
        .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
        .replace(/\s+/g, '');
}

export const isIraqiMobile = (value: string): boolean =>
    /^07\d{9}$/.test(normalizeDigits(value));
