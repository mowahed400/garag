import { useI18n } from '@/i18n';
import type { FinanceValue } from '@/types/finance';

export function useFinanceFormat() {
    const { t, money, time } = useI18n();

    function format(value: FinanceValue): string {
        if ('amount' in value) return money(value.amount);
        if ('text' in value) return t(value.text);
        if ('time' in value) return time(value.time);
        return value.literal;
    }

    return { format };
}
