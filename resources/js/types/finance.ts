import type { TranslationKey } from '@/i18n';

export type FinanceValue =
    | { text: TranslationKey }
    | { amount: number }
    | { time: string }
    | { literal: string };

export type FinanceStat = {
    label: TranslationKey;
    value: FinanceValue;
    hint: TranslationKey;
};

export type FinanceBlock =
    | {
          kind: 'table';
          title: TranslationKey;
          subtitle?: TranslationKey;
          columns: TranslationKey[];
          rows: {
              cells: {
                  value: FinanceValue;
                  tone?: 'success' | 'warning' | 'danger' | 'brand' | 'neutral';
              }[];
              href?: string;
          }[];
          minWidth: string;
      }
    | {
          kind: 'details';
          title: TranslationKey;
          rows: { label: TranslationKey; value: FinanceValue }[];
      }
    | { kind: 'info'; title: TranslationKey; body: TranslationKey }
    | { kind: 'caption'; text: TranslationKey }
    | { kind: 'flow'; cards: FinanceStat[] }
    | { kind: 'group'; blocks: FinanceBlock[] };

export type FinanceScreen = {
    title: TranslationKey;
    subtitle: TranslationKey;
    actions: {
        label: TranslationKey;
        href?: string;
        inactive?: boolean;
        /** Default: the last action is primary, the ones before it soft. */
        variant?: 'primary' | 'secondary' | 'soft';
    }[];
    filters: TranslationKey[];
    stats: FinanceStat[];
    blocks: FinanceBlock[];
};
