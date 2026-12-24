export const TRANSFER_BALANCE = 620000;
export const TRANSFER_ID = 'ST-0712';
export const TRANSFER_STORAGE_KEY = 'transfer-simulation:mansour:v1';
export type TransferStage =
    | 'create'
    | 'review'
    | 'processing'
    | 'completed'
    | 'failed';
export type TransferDraft = {
    stage: TransferStage;
    amount: string;
    source: string;
    destination: string;
    reason: string | null;
};

export function initialTransfer(): TransferDraft {
    return {
        stage: 'create',
        amount: '100000',
        source: 'mansour',
        destination: 'owner-4215',
        reason: null,
    };
}

export function normalizeTransferAmount(input: string): string {
    return input
        .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
        .replace(/٬/g, ',')
        .trim();
}

export function parseTransferAmount(input: string): number | null {
    const normalized = normalizeTransferAmount(input);
    if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(normalized)) return null;
    const amount = Number(normalized.replace(/,/g, ''));
    return Number.isSafeInteger(amount) &&
        amount > 0 &&
        amount <= TRANSFER_BALANCE
        ? amount
        : null;
}

export function validTransfer(draft: TransferDraft): boolean {
    return (
        parseTransferAmount(draft.amount) !== null &&
        draft.source === 'mansour' &&
        draft.destination === 'owner-4215'
    );
}

export function restoreTransfer(saved: string | null): TransferDraft {
    if (!saved) return initialTransfer();
    try {
        const value: unknown = JSON.parse(saved);
        if (!value || typeof value !== 'object') return initialTransfer();
        const draft = value as Partial<TransferDraft>;
        if (
            !['create', 'review', 'processing', 'completed', 'failed'].includes(
                draft.stage ?? '',
            ) ||
            typeof draft.amount !== 'string' ||
            typeof draft.source !== 'string' ||
            typeof draft.destination !== 'string' ||
            !(draft.reason === null || typeof draft.reason === 'string')
        )
            return initialTransfer();
        const restored = draft as TransferDraft;
        return restored.stage === 'create' || validTransfer(restored)
            ? restored
            : initialTransfer();
    } catch {
        return initialTransfer();
    }
}

export function transitionTransfer(
    draft: TransferDraft,
    next: TransferStage,
): boolean {
    const allowed: Record<TransferStage, TransferStage[]> = {
        create: ['review'],
        review: ['create', 'processing'],
        processing: ['completed', 'failed'],
        completed: [],
        failed: ['create'],
    };
    if (
        !allowed[draft.stage].includes(next) ||
        (next !== 'create' && !validTransfer(draft))
    )
        return false;
    draft.stage = next;
    return true;
}

export function transferBalances(draft: TransferDraft) {
    const amount = parseTransferAmount(draft.amount) ?? 0;
    const reserved = draft.stage === 'processing' ? amount : 0;
    const paid = draft.stage === 'completed' ? amount : 0;
    return {
        available: TRANSFER_BALANCE - reserved - paid,
        reserved,
        total: TRANSFER_BALANCE - paid,
    };
}
