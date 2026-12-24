import assert from 'node:assert/strict';
import test from 'node:test';
import { planNumber, planEstimate } from '../../resources/js/lib/planForm.ts';
import {
    initialMessage,
    messageErrors,
    recordMessage,
    validDemoDate,
    isMessageDraft,
} from '../../resources/js/lib/messageDemo.ts';

await test('plan amounts accept localized digits and reject invalid grouping and fractions', () => {
    for (const input of ['150000', '150,000', '١٥٠٬٠٠٠'])
        assert.equal(planNumber(input), 150000);
    for (const input of [
        '',
        '0',
        '-1',
        '1e3',
        '150,00',
        '1.5',
        '9007199254740992',
    ])
        assert.equal(planNumber(input), null);
    assert.equal(planNumber('٢٫٥', true), 2.5);
    for (const input of ['-1', '101', '1.234', '1,0'])
        assert.equal(planNumber(input, true), null);
});
await test('commission estimates reconcile at boundaries and fractional rates', () => {
    for (const rate of ['0', '1.5', '2', '2.5', '100']) {
        const result = planEstimate(rate);
        assert.equal(result.payment, result.commission + result.net);
        assert.ok(result.net >= 0);
    }
    assert.deepEqual(planEstimate('٢'), {
        payment: 10000,
        commission: 200,
        net: 9800,
    });
    assert.equal(planEstimate('invalid'), null);
});
await test('message validation covers audience, content, channels and calendar validity', () => {
    const draft = initialMessage(
        'Maintenance',
        'Local operation remains available.',
        'en',
    );
    assert.deepEqual(messageErrors(draft), []);
    assert.equal(validDemoDate('2025-02-30T02:00'), false);
    assert.equal(validDemoDate('2025-05-26T24:00'), false);
    assert.equal(validDemoDate('2025-05-26T02:00'), true);
    for (const [field, value] of [
        ['title', ' '],
        ['body', ''],
        ['channels', []],
        ['audience', 'invalid'],
        ['governorate', 'invalid'],
        ['scheduledAt', 'invalid'],
    ]) {
        assert.ok(messageErrors({ ...draft, [field]: value }).includes(field));
    }
    assert.deepEqual(
        messageErrors({ ...draft, mode: 'now', scheduledAt: '' }),
        [],
    );
});
await test('confirmation records a copy exactly once and rejects invalid requests', () => {
    const state = {
        draft: initialMessage('Maintenance', 'Demo body', 'en'),
        deliveries: [],
    };
    assert.equal(recordMessage(state), true);
    assert.equal(recordMessage(state), false);
    assert.equal(state.deliveries.length, 1);
    state.draft.title = 'Changed';
    state.draft.channels.push('sms');
    assert.equal(state.deliveries[0].title, 'Maintenance');
    assert.deepEqual(state.deliveries[0].channels, ['app', 'email']);
    state.draft = initialMessage('', '', 'en');
    assert.equal(recordMessage(state), false);
    for (const invalid of [
        null,
        {},
        [],
        { ...state.draft, channels: ['invalid'] },
    ])
        assert.equal(isMessageDraft(invalid), false);
});
