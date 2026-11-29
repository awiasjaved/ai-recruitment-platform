const createInterviewNotifier = (db, logError = console.error) => async (jobId, interviewId) => {
    if (!jobId) return;

    try {
        const [jobs] = await db.query(
            `SELECT j.*, jpp.user_id as provider_user_id, u.name as seeker_name
             FROM jobs j
             JOIN job_provider_profiles jpp ON j.provider_id = jpp.id
             JOIN interviews i ON i.job_id = j.id
             JOIN job_seeker_profiles jsp ON i.seeker_id = jsp.id
             JOIN users u ON jsp.user_id = u.id
             WHERE j.id = ? AND i.id = ?`,
            [jobId, interviewId]
        );

        if (jobs.length > 0) {
            await db.query(
                'INSERT INTO notifications (user_id, message, type) VALUES (?, ?, ?)',
                [
                    jobs[0].provider_user_id,
                    `${jobs[0].seeker_name} has completed the interview for your job "${jobs[0].title}"!`,
                    'candidate_match'
                ]
            );
        }
    } catch (error) {
        logError('CompleteInterview notification error:', error.message);
    }
};

module.exports = createInterviewNotifier;
