const test = require('node:test');
const assert = require('node:assert/strict');
const createInterviewNotifier = require('../services/interviewNotifier');

test('logs notification insert failures without rejecting completed evaluation flow', async () => {
    const loggedErrors = [];
    let queryCount = 0;
    const notifier = createInterviewNotifier({
        query: async () => {
            queryCount += 1;
            if (queryCount === 1) {
                return [[{
                    provider_user_id: 14,
                    seeker_name: 'Candidate',
                    title: 'Engineer'
                }], []];
            }
            throw new Error('notification insert unavailable');
        }
    }, (...args) => loggedErrors.push(args));

    await assert.doesNotReject(notifier(7, 51));

    assert.equal(queryCount, 2);
    assert.equal(loggedErrors.length, 1);
    assert.match(loggedErrors[0][1], /notification insert unavailable/);
});
