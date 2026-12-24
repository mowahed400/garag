export const MESSAGE_CHANNELS = ['app', 'email', 'sms'] as const;
export type MessageChannel = (typeof MESSAGE_CHANNELS)[number];
export type MessageDraft = {
    audience: string;
    governorate: string;
    channels: MessageChannel[];
    title: string;
    body: string;
    language: 'ar' | 'en';
    mode: 'now' | 'later';
    scheduledAt: string;
    submittedId: string | null;
};
export type DemoDelivery = MessageDraft & { id: string };
export type MessageState = { draft: MessageDraft; deliveries: DemoDelivery[] };
export function initialMessage(
    title: string,
    body: string,
    language: 'ar' | 'en',
): MessageDraft {
    return {
        audience: 'staff',
        governorate: 'baghdad',
        channels: ['app', 'email'],
        title,
        body,
        language,
        mode: 'later',
        scheduledAt: '2025-05-26T02:00',
        submittedId: null,
    };
}
export function validDemoDate(value: string): boolean {
    if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) return false;
    const parsed = new Date(value + ':00Z');
    return (
        Number.isFinite(parsed.getTime()) &&
        parsed.toISOString().slice(0, 16) === value
    );
}
export function messageErrors(draft: MessageDraft): string[] {
    const errors: string[] = [];
    if (!['staff', 'owners', 'drivers', 'registrants'].includes(draft.audience))
        errors.push('audience');
    if (!['baghdad', 'basra', 'all'].includes(draft.governorate))
        errors.push('governorate');
    if (
        !draft.channels.length ||
        draft.channels.some((channel) => !MESSAGE_CHANNELS.includes(channel))
    )
        errors.push('channels');
    if (!draft.title.trim() || draft.title.length > 160) errors.push('title');
    if (!draft.body.trim() || draft.body.length > 2000) errors.push('body');
    if (!['ar', 'en'].includes(draft.language)) errors.push('language');
    if (
        !['now', 'later'].includes(draft.mode) ||
        (draft.mode === 'later' && !validDemoDate(draft.scheduledAt))
    )
        errors.push('scheduledAt');
    return errors;
}
export function recordMessage(state: MessageState): boolean {
    if (state.draft.submittedId || messageErrors(state.draft).length)
        return false;
    const id = `DEMO-${state.deliveries.length + 1}`;
    state.draft.submittedId = id;
    state.deliveries.unshift({
        ...state.draft,
        channels: [...state.draft.channels],
        id,
    });
    return true;
}
export function isMessageDraft(value: unknown): value is MessageDraft {
    if (!value || typeof value !== 'object') return false;
    const draft = value as Record<string, unknown>;
    return (
        [
            'audience',
            'governorate',
            'title',
            'body',
            'language',
            'mode',
            'scheduledAt',
        ].every((key) => typeof draft[key] === 'string') &&
        ['ar', 'en'].includes(String(draft.language)) &&
        ['now', 'later'].includes(String(draft.mode)) &&
        Array.isArray(draft.channels) &&
        draft.channels.every((channel) => MESSAGE_CHANNELS.includes(channel)) &&
        (draft.submittedId === null || typeof draft.submittedId === 'string')
    );
}
