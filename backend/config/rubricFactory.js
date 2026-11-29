const createRubric = (reference_answer, keywords, criteria) => ({
    max_marks: 5,
    reference_answer,
    keywords,
    marking_criteria: criteria.map(([criterion, marks, criterionKeywords, matchMode]) => ({
        criterion,
        marks,
        keywords: criterionKeywords,
        ...(matchMode ? { match_mode: matchMode } : {})
    }))
});

const createBehaviorRubric = (topic, focusKeywords) => {
    const exampleKeywords = ['example', 'project', 'situation', 'experience'];
    const actionKeywords = ['role', 'approach', 'action', 'decision'];
    const outcomeKeywords = ['result', 'outcome', 'impact', 'learned'];
    const communicationKeywords = ['clear', 'communication', 'organized', 'professional'];
    const criteria = [
        [`Addresses ${topic}`, 1, focusKeywords, 'any'],
        ['Provides relevant details or a concrete example', 1, exampleKeywords, 'any'],
        ['Explains personal role, reasoning, or actions', 1, actionKeywords, 'any'],
        ['Describes an outcome, impact, or learning', 1, outcomeKeywords, 'any'],
        ['Communicates coherently and professionally', 1, communicationKeywords, 'coherent']
    ];
    const keywords = Array.from(new Set([
        ...focusKeywords,
        ...exampleKeywords,
        ...actionKeywords,
        ...outcomeKeywords,
        ...communicationKeywords
    ]));

    const rubric = createRubric(
        `A strong response about ${topic} directly addresses the prompt and uses truthful, relevant details. Where appropriate, it gives a specific example, explains the speaker's own role or reasoning, describes an outcome or lesson, and communicates coherently. Personal experiences and choices can differ; there is no single required answer.`,
        keywords,
        criteria
    );
    rubric.behavioral = true;
    return rubric;
};

module.exports = { createRubric, createBehaviorRubric };
