const test = require('node:test');
const assert = require('node:assert/strict');
const getEvaluationReviewStatus = require('../services/evaluationReview');

test('requires manual review when an answer flags review despite numeric marks', () => {
    const answers = [
        { marks_obtained: 0, review_status: 'manual_review_required' },
        { marks_obtained: 2, review_status: 'auto_graded' }
    ];

    assert.equal(getEvaluationReviewStatus(answers, false, 7), 'manual_review_required');
});

test('keeps auto-graded status when every answer is auto-graded', () => {
    const answers = [
        { marks_obtained: 0, review_status: 'auto_graded' },
        { marks_obtained: 2, review_status: 'auto_graded' }
    ];

    assert.equal(getEvaluationReviewStatus(answers, false, 7), 'auto_graded');
});

test('requires manual review for unscored answers and zero-mark evaluations', () => {
    assert.equal(getEvaluationReviewStatus([], true, 5), 'manual_review_required');
    assert.equal(getEvaluationReviewStatus([], false, 0), 'manual_review_required');
});
