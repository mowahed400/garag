import assert from 'node:assert/strict';
import test from 'node:test';
import {
    initialTransfer,
    parseTransferAmount,
    restoreTransfer,
    TRANSFER_BALANCE,
    transferBalances,
    transitionTransfer,
} from '../../resources/js/lib/transferSimulation.ts';

await test('accepts valid IQD amounts in both digit systems', () => {
    for (const input of ['100000', '100,000', '١٠٠٬٠٠٠', '١٠٠٠٠٠']) {
        assert.equal(parseTransferAmount(input), 100000);
    }
    assert.equal(parseTransferAmount('620000'), TRANSFER_BALANCE);
    assert.equal(parseTransferAmount('1'), 1);
});

await test('rejects empty, malformed, fractional, negative and excessive amounts', () => {
    for (const input of [
        '',
        ' ',
        '0',
        '-1',
        '1.5',
        '١٫٥',
        '1e5',
        '100,00',
        '620001',
        'Infinity',
        '1 000',
    ]) {
        assert.equal(parseTransferAmount(input), null, input);
    }
});

await test('review does not reserve; approval reserves; confirmation deducts once', () => {
    const draft = initialTransfer();
    assert.equal(transitionTransfer(draft, 'completed'), false);
    assert.equal(transitionTransfer(draft, 'review'), true);
    assert.deepEqual(transferBalances(draft), {
        available: 620000,
        reserved: 0,
        total: 620000,
    });
    assert.equal(transitionTransfer(draft, 'processing'), true);
    assert.deepEqual(transferBalances(draft), {
        available: 520000,
        reserved: 100000,
        total: 620000,
    });
    assert.equal(transitionTransfer(draft, 'processing'), false);
    assert.equal(transitionTransfer(draft, 'completed'), true);
    assert.deepEqual(transferBalances(draft), {
        available: 520000,
        reserved: 0,
        total: 520000,
    });
    assert.equal(transitionTransfer(draft, 'completed'), false);
    assert.equal(transitionTransfer(draft, 'failed'), false);
    assert.deepEqual(transferBalances(draft), {
        available: 520000,
        reserved: 0,
        total: 520000,
    });
});

await test('rejection releases the reservation; retry needs fresh approval', () => {
    const draft = initialTransfer();
    draft.amount = '٢٥٠٬٠٠٠';
    transitionTransfer(draft, 'review');
    transitionTransfer(draft, 'processing');
    assert.deepEqual(transferBalances(draft), {
        available: 370000,
        reserved: 250000,
        total: 620000,
    });
    transitionTransfer(draft, 'failed');
    assert.deepEqual(transferBalances(draft), {
        available: 620000,
        reserved: 0,
        total: 620000,
    });
    assert.equal(transitionTransfer(draft, 'processing'), false);
    assert.equal(transitionTransfer(draft, 'create'), true);
    assert.equal(draft.amount, '٢٥٠٬٠٠٠');
    assert.equal(transitionTransfer(draft, 'processing'), false);
});

await test('invalid amounts and beneficiaries cannot be approved', () => {
    for (const patch of [
        { amount: '700000' },
        { source: '' },
        { destination: 'unknown' },
    ]) {
        const draft = { ...initialTransfer(), ...patch };
        assert.equal(transitionTransfer(draft, 'review'), false);
        draft.stage = 'review';
        assert.equal(transitionTransfer(draft, 'processing'), false);
    }
});

await test('restores valid sessions and safely discards invalid saved state', () => {
    const draft = initialTransfer();
    draft.reason = 'Weekly settlement';
    transitionTransfer(draft, 'review');
    transitionTransfer(draft, 'processing');
    assert.deepEqual(restoreTransfer(JSON.stringify(draft)), draft);
    for (const input of [
        null,
        '{',
        'null',
        '[]',
        '{}',
        JSON.stringify({ ...draft, amount: '900000' }),
        JSON.stringify({ ...draft, stage: 'unknown' }),
    ]) {
        assert.deepEqual(restoreTransfer(input), initialTransfer());
    }
});

await test('balances reconcile at both boundaries and across representative amounts', () => {
    for (const amount of [1, 4900, 100000, 250000, TRANSFER_BALANCE]) {
        const draft = { ...initialTransfer(), amount: String(amount) };
        for (const stage of ['review', 'processing', 'completed']) {
            assert.equal(transitionTransfer(draft, stage), true);
            const balances = transferBalances(draft);
            assert.equal(
                balances.available + balances.reserved,
                balances.total,
            );
            assert.ok(balances.available >= 0);
        }
        assert.equal(transferBalances(draft).total, TRANSFER_BALANCE - amount);
    }
});
