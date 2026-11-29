const createUploadAccessMiddleware = db => async (req, res, next) => {
    const uploadPath = `/uploads${req.path}`;
    let rows;

    try {
        if (/^\/cvs\/[^/]+$/.test(req.path)) {
            [rows] = await db.query(
                'SELECT user_id FROM job_seeker_profiles WHERE cv_path = ?',
                [uploadPath]
            );

            if (rows.length === 0) {
                return res.status(404).json({ success: false, message: 'File not found' });
            }

            const isOwner = req.user.role === 'job_seeker' && rows[0].user_id === req.user.id;
            if (req.user.role !== 'admin' && req.user.role !== 'job_provider' && !isOwner) {
                return res.status(403).json({ success: false, message: 'Not authorized to access this file' });
            }
        } else if (/^\/interviews\/[^/]+$/.test(req.path)) {
            [rows] = await db.query(
                `SELECT jsp.user_id AS seeker_user_id, jpp.user_id AS provider_user_id
                 FROM interviews i
                 JOIN job_seeker_profiles jsp ON i.seeker_id = jsp.id
                 LEFT JOIN jobs j ON i.job_id = j.id
                 LEFT JOIN job_provider_profiles jpp ON j.provider_id = jpp.id
                 WHERE i.video_path = ?`,
                [uploadPath]
            );

            if (rows.length === 0) {
                return res.status(404).json({ success: false, message: 'File not found' });
            }

            const isOwnerSeeker = req.user.role === 'job_seeker' &&
                rows[0].seeker_user_id === req.user.id;
            const isOwnerProvider = req.user.role === 'job_provider' &&
                rows[0].provider_user_id === req.user.id;
            if (req.user.role !== 'admin' && !isOwnerSeeker && !isOwnerProvider) {
                return res.status(403).json({ success: false, message: 'Not authorized to access this file' });
            }
        } else {
            return res.status(404).json({ success: false, message: 'File not found' });
        }

        return next();
    } catch (error) {
        return next(error);
    }
};

module.exports = createUploadAccessMiddleware;
