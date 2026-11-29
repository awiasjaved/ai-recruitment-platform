const test = require('node:test');
const assert = require('node:assert/strict');
const createUploadAccessMiddleware = require('../middleware/uploadAccessMiddleware');

const requestFile = async ({ path, user, rows }) => {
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
    let nextError = null;
    const middleware = createUploadAccessMiddleware({
        query: async () => [rows, []]
    });

    await middleware({ path, user }, response, error => {
        nextCalled = !error;
        nextError = error || null;
    });

    return { response, nextCalled, nextError };
};

test('allows a seeker to access their own CV', async () => {
    const result = await requestFile({
        path: '/cvs/cv_7_123.pdf',
        user: { id: 7, role: 'job_seeker' },
        rows: [{ user_id: 7 }]
    });

    assert.equal(result.nextCalled, true);
    assert.equal(result.response.statusCode, null);
});

test('denies a seeker access to another seeker CV', async () => {
    const result = await requestFile({
        path: '/cvs/cv_8_123.pdf',
        user: { id: 7, role: 'job_seeker' },
        rows: [{ user_id: 8 }]
    });

    assert.equal(result.response.statusCode, 403);
});

test('allows the interview seeker and assigned provider to access its video', async () => {
    const rows = [{ seeker_user_id: 7, provider_user_id: 9 }];
    const seekerResult = await requestFile({
        path: '/interviews/interview_7_123.mp4',
        user: { id: 7, role: 'job_seeker' },
        rows
    });
    const providerResult = await requestFile({
        path: '/interviews/interview_7_123.mp4',
        user: { id: 9, role: 'job_provider' },
        rows
    });

    assert.equal(seekerResult.nextCalled, true);
    assert.equal(providerResult.nextCalled, true);
});

test('denies unrelated providers access to interview videos', async () => {
    const result = await requestFile({
        path: '/interviews/interview_7_123.mp4',
        user: { id: 10, role: 'job_provider' },
        rows: [{ seeker_user_id: 7, provider_user_id: 9 }]
    });

    assert.equal(result.response.statusCode, 403);
});

test('returns not found for unregistered or unsupported upload paths', async () => {
    const missingFile = await requestFile({
        path: '/cvs/missing.pdf',
        user: { id: 7, role: 'job_seeker' },
        rows: []
    });
    const unsupportedPath = await requestFile({
        path: '/other/file.txt',
        user: { id: 7, role: 'job_seeker' },
        rows: []
    });

    assert.equal(missingFile.response.statusCode, 404);
    assert.equal(unsupportedPath.response.statusCode, 404);
});
