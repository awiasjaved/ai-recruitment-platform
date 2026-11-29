const MODEL_ID = 'Xenova/all-MiniLM-L6-v2';
const SEMANTIC_RECOVERY_WEIGHT = 0.25;
const MIN_SIMILARITY_FOR_AUTO_GRADE = 0.25;
const MAX_SIMILARITY_FOR_CLEARLY_IRRELEVANT = 0.1;

let extractorPromise;

const getExtractor = async () => {
    if (!extractorPromise) {
        extractorPromise = import('@huggingface/transformers')
            .then(({ pipeline }) => pipeline('feature-extraction', MODEL_ID, { device: 'cpu' }))
            .catch(error => {
                extractorPromise = null;
                throw error;
            });
    }

    return extractorPromise;
};

const getEmbedding = async text => {
    const extractor = await getExtractor();
    const tensor = await extractor(text, { pooling: 'mean', normalize: true });
    return Array.from(tensor.data);
};

const cosineSimilarity = (left, right) => {
    if (!left.length || left.length !== right.length) {
        throw new Error('Embedding dimensions must match and be non-empty');
    }

    let dotProduct = 0;
    let leftMagnitude = 0;
    let rightMagnitude = 0;

    for (let index = 0; index < left.length; index += 1) {
        dotProduct += left[index] * right[index];
        leftMagnitude += left[index] ** 2;
        rightMagnitude += right[index] ** 2;
    }

    if (leftMagnitude === 0 || rightMagnitude === 0) return 0;
    return Math.max(0, Math.min(1, dotProduct / Math.sqrt(leftMagnitude * rightMagnitude)));
};

const semanticSimilarity = async (answer, referenceAnswer) => {
    const [answerEmbedding, referenceEmbedding] = await Promise.all([
        getEmbedding(answer),
        getEmbedding(referenceAnswer)
    ]);

    return cosineSimilarity(answerEmbedding, referenceEmbedding);
};

const normalize = value => String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');

const KEYWORD_CONCEPTS = [
    ['get', 'gets', 'fetch', 'fetches', 'retrieve', 'retrieves', 'read', 'reads', 'obtain', 'obtains'],
    ['post', 'create', 'creates', 'submit', 'submits', 'send', 'sends', 'add', 'adds', 'insert', 'inserts'],
    ['put', 'replace', 'replaces', 'replace entire', 'replaces entire', 'replace whole', 'replaces whole', 'overwrite', 'overwrites', 'full update', 'fully update', 'fully updates', 'update entire', 'updates entire', 'update whole', 'updates whole'],
    ['patch', 'partial update', 'partially update', 'update partially', 'updates partially', 'update part', 'updates part', 'update a part', 'updates a part', 'modify part', 'modifies part', 'update selected fields', 'updates selected fields', 'update specific fields', 'updates specific fields', 'modify individual fields', 'modifies individual fields'],
    ['delete', 'deletes', 'remove', 'removes', 'erase', 'erases'],
    ['resource', 'resources', 'endpoint', 'endpoints', 'uri', 'uris', 'url', 'urls', 'route', 'routes', 'path', 'paths'],
    ['http method', 'http methods', 'get', 'post', 'put', 'patch', 'delete'],
    ['status code', 'status codes', 'http status code', 'http status codes', 'response code', 'response codes']
].map(concept => concept.map(normalize));

const BEHAVIOR_CONCEPTS = [
    ['web', 'website', 'websites', 'web development', 'frontend', 'front end', 'backend', 'back end', 'full stack', 'fullstack', 'software'],
    ['team', 'teams', 'collaborate', 'collaborated', 'collaborating', 'cooperate', 'cooperated', 'together', 'developers', 'designers', 'colleagues', 'peers', 'cross functional'],
    ['project', 'projects', 'example', 'examples', 'situation', 'experience', 'application', 'applications', 'system', 'systems'],
    ['role', 'approach', 'action', 'actions', 'decision', 'decisions', 'implement', 'implemented', 'build', 'built', 'building', 'develop', 'developed', 'developing', 'create', 'created', 'creating', 'integrate', 'integrated', 'integrating', 'use', 'used', 'using', 'divide', 'divided', 'communicate', 'communicated', 'communicating', 'review', 'reviewed', 'solving', 'solve', 'solved', 'test', 'tested', 'testing', 'fix', 'fixed', 'design', 'designed', 'contribute', 'contributed', 'coordinate', 'coordinated'],
    ['outcome', 'result', 'impact', 'learned', 'complete', 'completed', 'deliver', 'delivered', 'on time', 'improve', 'improved', 'improve its reliability', 'reliability', 'performance', 'success', 'successfully', 'benefit', 'resolve', 'resolved', 'finish', 'finished', 'built', 'developed', 'created', 'implemented', 'launched', 'produced'],
    ['communication', 'communicate', 'communicated', 'discuss', 'discussed', 'coordinate', 'coordinated', 'regular updates', 'explain', 'explained', 'document', 'documented', 'organized', 'clear', 'professional']
].map(concept => concept.map(normalize));

const includesPhrase = (text, phrase) => {
    const normalizedPhrase = normalize(phrase);
    if (!normalizedPhrase) return false;
    return ` ${text} `.includes(` ${normalizedPhrase} `);
};

const conceptsForKeywords = (keywords, includeBehaviorConcepts = false) => {
    const concepts = new Map();
    const availableConcepts = includeBehaviorConcepts
        ? [...KEYWORD_CONCEPTS, ...BEHAVIOR_CONCEPTS]
        : KEYWORD_CONCEPTS;

    for (const keyword of keywords) {
        const normalizedKeyword = normalize(keyword);
        const concept = availableConcepts.find(variants => variants.includes(normalizedKeyword)) || [normalizedKeyword];
        concepts.set(concept[0], concept);
    }

    return Array.from(concepts.values());
};

const matchesConcept = (answer, concept) => concept.some(variant => includesPhrase(answer, variant));

const isKeyboardMash = answer => {
    const compactAnswer = answer.replace(/[^a-z]/g, '');
    const keyboardRows = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
    return keyboardRows.some(row => {
        for (let index = 0; index <= row.length - 6; index += 1) {
            const sequence = row.slice(index, index + 6);
            if (compactAnswer.includes(sequence) || compactAnswer.includes([...sequence].reverse().join(''))) {
                return true;
            }
        }
        return false;
    });
};

const isCoherentResponse = answer => {
    const words = answer.split(' ');
    const wordsWithVowels = words.filter(word => /[aeiou]/.test(word)).length;
    return words.length >= 8 && wordsWithVowels / words.length >= 0.6;
};

const isValidRubric = (question, maxMarks) => {
    if (question.manual_configuration_required) return false;
    if (typeof question.reference_answer !== 'string' || !question.reference_answer.trim()) return false;
    if (!Array.isArray(question.keywords) ||
        question.keywords.length === 0 ||
        !question.keywords.every(keyword => typeof keyword === 'string' && normalize(keyword))) return false;
    if (!Array.isArray(question.marking_criteria) || question.marking_criteria.length === 0) return false;

    const points = question.marking_criteria.map(criterion => Number(criterion.marks));
    return question.marking_criteria.every((criterion, index) =>
        criterion &&
        typeof criterion.criterion === 'string' &&
        Array.isArray(criterion.keywords) &&
        criterion.keywords.length > 0 &&
        criterion.keywords.every(keyword => typeof keyword === 'string' && normalize(keyword)) &&
        Number.isFinite(points[index]) &&
        points[index] > 0
    ) && Math.abs(points.reduce((total, value) => total + value, 0) - maxMarks) < 0.001;
};

const manualReviewResult = (maxMarks, evaluationNote, similarityScore = null, keywordCoverage = 0) => ({
    marks_obtained: null,
    max_marks: maxMarks,
    similarity_score: similarityScore,
    keyword_coverage: keywordCoverage,
    review_status: 'manual_review_required',
    evaluation_note: evaluationNote
});

const evaluateAnswer = async (question, answer, options = {}) => {
    const maxMarks = Number(question.max_marks ?? question.marks);
    if (!Number.isFinite(maxMarks) || maxMarks < 0) {
        throw new Error('Question must have a non-negative maximum mark value');
    }

    const normalizedAnswer = normalize(answer || '');
    if (!normalizedAnswer) {
        return {
            marks_obtained: 0,
            max_marks: maxMarks,
            similarity_score: null,
            keyword_coverage: 0,
            review_status: 'auto_graded',
            evaluation_note: 'Empty answer'
        };
    }

    if (!isValidRubric(question, maxMarks)) {
        return manualReviewResult(maxMarks, 'Reference answer, keywords, and point-valued marking criteria require manual configuration');
    }

    const contradictoryCriterion = question.marking_criteria.find(criterion =>
        Array.isArray(criterion.contradictions) &&
        criterion.contradictions.some(claim => includesPhrase(normalizedAnswer, claim))
    );

    if (contradictoryCriterion) {
        return {
            marks_obtained: 0,
            max_marks: maxMarks,
            similarity_score: null,
            keyword_coverage: 0,
            review_status: 'manual_review_required',
            evaluation_note: `Potential contradiction of rubric criterion: ${contradictoryCriterion.criterion}`
        };
    }

    const keywordConcepts = conceptsForKeywords(question.keywords, question.behavioral);
    const matchedKeywordConcepts = keywordConcepts
        .filter(concept => matchesConcept(normalizedAnswer, concept));
    const keywordCoverage = matchedKeywordConcepts.length / keywordConcepts.length;
    const criterionScores = question.marking_criteria.map(criterion => {
        const criterionConcepts = conceptsForKeywords(criterion.keywords, question.behavioral);
        const matched = criterionConcepts.filter(concept => matchesConcept(normalizedAnswer, concept)).length;
        if (criterion.match_mode === 'any') {
            return matched > 0 ? Number(criterion.marks) : 0;
        }
        if (criterion.match_mode === 'coherent') {
            return isCoherentResponse(normalizedAnswer) ? Number(criterion.marks) : 0;
        }
        return Number(criterion.marks) * (matched / criterionConcepts.length);
    });
    const hasBehavioralTopicEvidence = question.behavioral && criterionScores[0] > 0;
    const criteriaMarks = question.behavioral && !hasBehavioralTopicEvidence
        ? 0
        : criterionScores.reduce((total, marks) => total + marks, 0);
    const hasBehavioralEvidence = question.behavioral &&
        hasBehavioralTopicEvidence &&
        criterionScores.filter(marks => marks > 0).length >= 2;

    const similarity = options.similarityFn
        ? await options.similarityFn(String(answer), question.reference_answer)
        : await semanticSimilarity(String(answer), question.reference_answer);
    if (!Number.isFinite(similarity)) {
        throw new Error('Semantic similarity returned a non-finite value');
    }

    const boundedSimilarity = Math.max(0, Math.min(1, similarity));
    const hasRelevantEvidence = question.behavioral
        ? hasBehavioralEvidence
        : matchedKeywordConcepts.length > 0;
    const semanticRecovery = hasRelevantEvidence
        ? (maxMarks - criteriaMarks) * boundedSimilarity * SEMANTIC_RECOVERY_WEIGHT
        : 0;
    const marksObtained = Math.min(maxMarks, Math.round((criteriaMarks + semanticRecovery) * 100) / 100);
    const clearlyIrrelevant = !hasRelevantEvidence &&
        (boundedSimilarity < MAX_SIMILARITY_FOR_CLEARLY_IRRELEVANT || isKeyboardMash(normalizedAnswer));
    const reviewRequired = !clearlyIrrelevant &&
        (!hasRelevantEvidence ||
            (boundedSimilarity < MIN_SIMILARITY_FOR_AUTO_GRADE && !hasBehavioralEvidence));

    return {
        marks_obtained: marksObtained,
        max_marks: maxMarks,
        similarity_score: Math.round(boundedSimilarity * 10000) / 10000,
        keyword_coverage: Math.round(keywordCoverage * 10000) / 10000,
        review_status: reviewRequired ? 'manual_review_required' : 'auto_graded',
        evaluation_note: clearlyIrrelevant
            ? 'No rubric keywords or meaningful similarity found; answer graded as irrelevant'
            : reviewRequired
            ? 'Evidence is insufficient or inconsistent; human review is required'
            : 'Marks awarded from rubric keyword coverage with semantic similarity as supporting evidence'
    };
};

module.exports = {
    evaluateAnswer,
    cosineSimilarity
};
