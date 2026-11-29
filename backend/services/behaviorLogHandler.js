const createBehaviorLogHandler = (db, logError = console.error) => async (req, res) => {
    try {
        const { behavior_type } = req.body;
        const interviewId = req.params.id;
        const validBehaviors = ['looking_away', 'multiple_faces', 'excessive_movement'];

        if (!validBehaviors.includes(behavior_type)) {
            return res.status(400).json({
                success: false,
                message: 'Behavior type galat hai'
            });
        }

        const [inserted] = await db.query(
            `INSERT INTO behavior_logs (interview_id, behavior_type)
             SELECT i.id, ?
             FROM interviews i
             JOIN job_seeker_profiles jsp ON i.seeker_id = jsp.id
             WHERE i.id = ? AND jsp.user_id = ?`,
            [behavior_type, interviewId, req.user.id]
        );
        if (inserted.affectedRows !== 1) {
            return res.status(404).json({
                success: false,
                message: 'Interview nahi mili'
            });
        }

        const [count] = await db.query(
            `SELECT COUNT(*) as total FROM behavior_logs
             WHERE interview_id = ? AND behavior_type = ?`,
            [interviewId, behavior_type]
        );

        return res.status(201).json({
            success: true,
            message: 'Behavior logged',
            total_flags: count[0].total
        });
    } catch (error) {
        logError('SaveBehaviorLog error:', error.message);
        return res.status(500).json({
            success: false,
            message: 'Server error',
            error: error.message
        });
    }
};

module.exports = createBehaviorLogHandler;
