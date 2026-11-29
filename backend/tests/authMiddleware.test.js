const test = require('node:test');
const assert = require('node:assert/strict');
const { createProtectMiddleware } = require('../middleware/authMiddleware');

const invokeProtect = async user => {
    const response = {
        statusCode: null,
        body: null,
        status(code) {
            this.statusCode = code;
            return this;
        },
        json(body) {
            this.body = body;
            return this;
        }
    };
    let nextCalled = false;
    const middleware = createProtectMiddleware(
        { query: async () => [[user], []] },
        { verify: () => ({ id: user.id }) }
    );

    await middleware(
        { headers: { authorization: 'Bearer test-token' } , user: null },
        response,
        () => { nextCalled = true; }
    );

    return { response, nextCalled };
};

test('rejects inactive users with an unauthorized response', async () => {
    const { response, nextCalled } = await invokeProtect({
        id: 8,
        name: 'Inactive',
        email: 'inactive@example.test',
        role: 'job_seeker',
        is_active: 0
    });

    assert.equal(response.statusCode, 401);
    assert.equal(response.body.message, 'User account is inactive');
    assert.equal(nextCalled, false);
});

test('continues authentication for active users', async () => {
    const { response, nextCalled } = await invokeProtect({
        id: 9,
        name: 'Active',
        email: 'active@example.test',
        role: 'job_seeker',
        is_active: 1
    });

    assert.equal(response.statusCode, null);
    assert.equal(nextCalled, true);
});
