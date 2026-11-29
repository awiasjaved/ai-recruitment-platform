const test = require('node:test');
const assert = require('node:assert/strict');
const { evaluateAnswer } = require('../services/answerEvaluator');
const assessmentRubrics = require('../config/assessmentRubrics');
const interviewRubrics = require('../config/interviewRubrics')['web development'];

const configuredQuestion = {
    marks: 5,
    reference_answer: 'A promise represents a future value and can be resolved or rejected.',
    keywords: ['future value', 'resolved', 'rejected'],
    marking_criteria: [
        { criterion: 'Defines a promise as a future value', marks: 2, keywords: ['future value'] },
        { criterion: 'Explains resolution', marks: 1.5, keywords: ['resolved'] },
        { criterion: 'Explains rejection', marks: 1.5, keywords: ['rejected'], contradictions: ['promises cannot be rejected'] }
    ]
};
const restApiQuestion = assessmentRubrics['web development']['What are the main HTTP methods used in REST APIs?'];
const interviewExamples = [
    {
        question: 'Tell us about your experience in web development. What projects have you worked on?',
        answer: 'I have experience in web development using HTML, CSS, JavaScript, React, Node.js, and MySQL. I have developed responsive websites, dashboards, authentication systems, and REST APIs. I also integrate frontend applications with backend services and databases.'
    },
    {
        question: 'Explain how you design REST APIs.',
        answer: 'I design REST APIs by identifying resources and creating endpoints. I use GET to retrieve data, POST to create resources, PUT to replace resources, PATCH to update specific fields, and DELETE to remove resources. I use JSON, HTTP status codes, input validation, authentication, authorization, and proper error handling.'
    },
    {
        question: 'Tell us about your experience working in a team.',
        answer: 'I have worked with developers and designers on web projects. We used Git for version control, divided tasks, communicated regularly, reviewed code, and solved problems together to complete projects on time.'
    },
    {
        question: 'What is your biggest technical achievement so far?',
        answer: 'My biggest technical achievement was building a full-stack application using React, Node.js, and MySQL. I implemented user authentication, REST APIs, database integration, and a responsive dashboard. I tested the application and fixed bugs to improve its reliability.'
    }
];

test('awards full rubric marks for a correct answer', async () => {
    const result = await evaluateAnswer(
        configuredQuestion,
        'A promise represents a future value and can be resolved or rejected.',
        { similarityFn: async () => 0.95 }
    );

    assert.equal(result.marks_obtained, 5);
    assert.equal(result.review_status, 'auto_graded');
});

test('awards full REST API marks for equivalent method and operation wording', async () => {
    const result = await evaluateAnswer(
        restApiQuestion,
        'GET fetches resources, POST submits or creates them, PUT replaces the whole resource, PATCH updates selected fields, and DELETE removes it.',
        { similarityFn: async () => 0.7 }
    );

    assert.equal(result.marks_obtained, 5);
    assert.equal(result.review_status, 'auto_graded');
});

test('grades actual saved interview answers with the CPU MiniLM model', async () => {
    const minimumReasonableScores = [3, 3, 3, 3];

    for (const [index, example] of interviewExamples.entries()) {
        const question = interviewRubrics[example.question];
        const result = await evaluateAnswer(question, example.answer);

        assert.ok(
            result.marks_obtained >= minimumReasonableScores[index],
            `${example.question}: expected at least ${minimumReasonableScores[index]}, got ${result.marks_obtained}`
        );
        assert.equal(result.review_status, 'auto_graded', example.question);
    }
});

test('auto-grades keyboard-mash gibberish as zero using CPU MiniLM', async () => {
    const question = interviewRubrics['Tell us about a difficult bug you faced and how you solved it.'];
    const result = await evaluateAnswer(question, 'asdfghjkl123');

    assert.equal(result.marks_obtained, 0);
    assert.equal(result.review_status, 'auto_graded');
});

test('awards partial REST API marks for correctly explained methods', async () => {
    const result = await evaluateAnswer(
        restApiQuestion,
        'GET reads a resource and POST submits it.',
        { similarityFn: async () => 0.7 }
    );

    assert.equal(result.marks_obtained, 2.53);
    assert.equal(result.review_status, 'auto_graded');
});

test('auto-grades clearly irrelevant gibberish as zero without manual review', async () => {
    const result = await evaluateAnswer(
        configuredQuestion,
        'florp zindle wubba qxqv',
        { similarityFn: async () => 0.02 }
    );

    assert.equal(result.marks_obtained, 0);
    assert.equal(result.keyword_coverage, 0);
    assert.equal(result.review_status, 'auto_graded');
});

test('auto-grades the reported gibberish examples at their low MiniLM similarity', async () => {
    for (const [answer, similarity] of [['sfsdf', 0.0514], ['adsdasd', 0]]) {
        const result = await evaluateAnswer(
            restApiQuestion,
            answer,
            { similarityFn: async () => similarity }
        );

        assert.equal(result.marks_obtained, 0, answer);
        assert.equal(result.review_status, 'auto_graded', answer);
    }
});

test('does not award marks based on similarity without keyword evidence', async () => {
    const result = await evaluateAnswer(
        configuredQuestion,
        'An asynchronous construct represents an eventual outcome.',
        { similarityFn: async () => 0.99 }
    );

    assert.equal(result.marks_obtained, 0);
    assert.equal(result.review_status, 'manual_review_required');
});

test('keeps plausible but uncertain answers for manual review', async () => {
    const result = await evaluateAnswer(
        configuredQuestion,
        'The program eventually returns a value after some work.',
        { similarityFn: async () => 0.18 }
    );

    assert.equal(result.marks_obtained, 0);
    assert.equal(result.keyword_coverage, 0);
    assert.equal(result.review_status, 'manual_review_required');
});

test('awards partial marks when only some rubric concepts are present', async () => {
    const result = await evaluateAnswer(
        configuredQuestion,
        'A promise represents a future value.',
        { similarityFn: async () => 0.8 }
    );

    assert.ok(result.marks_obtained > 2);
    assert.ok(result.marks_obtained < 5);
    assert.equal(result.keyword_coverage, 0.3333);
});

test('flags configured contradictory claims for human review', async () => {
    const result = await evaluateAnswer(
        configuredQuestion,
        'A promise represents a future value, but promises cannot be rejected.',
        { similarityFn: async () => 0.9 }
    );

    assert.equal(result.marks_obtained, 0);
    assert.equal(result.review_status, 'manual_review_required');
});

test('awards zero for an empty answer without requiring model inference', async () => {
    const result = await evaluateAnswer(configuredQuestion, '  ');

    assert.equal(result.marks_obtained, 0);
    assert.equal(result.similarity_score, null);
    assert.equal(result.review_status, 'auto_graded');
});
