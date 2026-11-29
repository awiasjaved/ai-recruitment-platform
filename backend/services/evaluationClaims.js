const { randomUUID } = require('crypto');

const EVALUATION_CLAIM_TIMEOUT_SECONDS = 900;
const TABLE_NAMES = new Set(['assessments', 'interviews']);

const getTableName = tableName => {
    if (!TABLE_NAMES.has(tableName)) {
        throw new Error(`Unsupported evaluation table: ${tableName}`);
    }

    return tableName;
};

const claimEvaluation = async (db, tableName, id) => {
    const table = getTableName(tableName);
    const claimToken = randomUUID();
    const [result] = await db.query(
        `UPDATE ${table}
         SET evaluation_status = 'evaluating',
             evaluation_started_at = CURRENT_TIMESTAMP(6),
             evaluation_claim_token = ?
         WHERE id = ? AND status = 'pending'
         AND (
             evaluation_status IN ('not_started', 'failed')
             OR (
                 evaluation_status = 'evaluating'
                 AND evaluation_started_at <= DATE_SUB(
                     CURRENT_TIMESTAMP(6),
                     INTERVAL ${EVALUATION_CLAIM_TIMEOUT_SECONDS} SECOND
                 )
             )
         )`,
        [claimToken, id]
    );

    return result.affectedRows === 1 ? claimToken : null;
};

const markEvaluationFailed = async (db, tableName, id, claimToken) => {
    const table = getTableName(tableName);
    const [result] = await db.query(
        `UPDATE ${table}
         SET evaluation_status = 'failed',
             evaluation_started_at = NULL,
             evaluation_claim_token = NULL
         WHERE id = ? AND evaluation_status = 'evaluating'
         AND evaluation_claim_token = ?`,
        [id, claimToken]
    );

    return result.affectedRows === 1;
};

module.exports = {
    EVALUATION_CLAIM_TIMEOUT_SECONDS,
    claimEvaluation,
    markEvaluationFailed
};
