const test = require('node:test');
const assert = require('node:assert/strict');
const createBehaviorLogHandler = require('../services/behaviorLogHandler');

const invokeBehaviorLog = async ({ authorized }) => {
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
    const queries = [];
    const handler = createBehaviorLogHandler({
        query: async (sql, params) => {
            queries.push({ sql, params });
            if (sql.startsWith('INSERT')) {
                return [{ affectedRows: authorized ? 1 : 0 }, []];
            }
            return [[{ total: 3 }], []];
        }
    });

    await handler(
        {
            body: { behavior_type: 'looking_away' },
            params: { id: '44' },
            user: { id: 12, role: 'job_seeker' }
        },
        response
    );

    return { response, queries };
};

test('inserts behavior logs only when the interview belongs to the seeker', async () => {
    const { response, queries } = await invokeBehaviorLog({ authorized: true });

    assert.equal(response.statusCode, 201);
    assert.equal(response.body.total_flags, 3);
    assert.match(queries[0].sql, /jsp\.user_id = \?/);
    assert.deepEqual(queries[0].params, ['looking_away', '44', 12]);
});

test('does not insert or count behavior logs for another users interview', async () => {
    const { response, queries } = await invokeBehaviorLog({ authorized: false });

    assert.equal(response.statusCode, 404);
    assert.equal(queries.length, 1);
});
