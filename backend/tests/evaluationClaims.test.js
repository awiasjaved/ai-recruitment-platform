const test = require('node:test');
const assert = require('node:assert/strict');
const { claimEvaluation, markEvaluationFailed } = require('../services/evaluationClaims');

const createDatabase = outcomes => {
    const queries = [];
    return {
        queries,
        query: async (sql, params) => {
            queries.push({ sql, params });
            return [outcomes.shift(), []];
        }
    };
};

test('rejects a duplicate submission while an evaluation claim is active', async () => {
    const db = createDatabase([{ affectedRows: 1 }, { affectedRows: 0 }]);

    const [firstClaim, duplicateClaim] = await Promise.all([
        claimEvaluation(db, 'assessments', 21),
        claimEvaluation(db, 'assessments', 21)
    ]);

    assert.ok(firstClaim);
    assert.equal(duplicateClaim, null);
    assert.match(db.queries[0].sql, /evaluation_status IN \('not_started', 'failed'\)/);
    assert.match(db.queries[0].sql, /evaluation_started_at <= DATE_SUB/);
    assert.match(db.queries[0].sql, /evaluation_claim_token = \?/);
});

test('allows an evaluation retry after a failed claim is released', async () => {
    const db = createDatabase([
        { affectedRows: 1 },
        { affectedRows: 1 },
        { affectedRows: 1 }
    ]);

    const failedToken = await claimEvaluation(db, 'interviews', 32);
    const released = await markEvaluationFailed(db, 'interviews', 32, failedToken);
    const retryToken = await claimEvaluation(db, 'interviews', 32);

    assert.equal(released, true);
    assert.ok(retryToken);
    assert.notEqual(retryToken, failedToken);
    assert.deepEqual(db.queries[1].params, [32, failedToken]);
    assert.match(db.queries[1].sql, /evaluation_claim_token = \?/);
});

test('a stale claimant cannot clear a newer claimant state', async () => {
    const db = createDatabase([
        { affectedRows: 1 },
        { affectedRows: 1 },
        { affectedRows: 0 }
    ]);

    const staleToken = await claimEvaluation(db, 'interviews', 37);
    const replacementToken = await claimEvaluation(db, 'interviews', 37);
    const staleRelease = await markEvaluationFailed(db, 'interviews', 37, staleToken);

    assert.ok(replacementToken);
    assert.notEqual(replacementToken, staleToken);
    assert.equal(staleRelease, false);
    assert.match(db.queries[2].sql, /evaluation_claim_token = \?/);
});

test('rejects table names that cannot be safely interpolated', async () => {
    await assert.rejects(
        claimEvaluation({ query: async () => [{ affectedRows: 1 }] }, 'users', 1),
        /Unsupported evaluation table/
    );
});
