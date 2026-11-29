const getEvaluationReviewStatus = (answers, hasUnscoredAnswer, maxMarks) => {
    const hasAnswerRequiringReview = answers.some(
        answer => answer.review_status === 'manual_review_required'
    );

    return hasUnscoredAnswer || hasAnswerRequiringReview || maxMarks === 0
        ? 'manual_review_required'
        : 'auto_graded';
};

module.exports = getEvaluationReviewStatus;
