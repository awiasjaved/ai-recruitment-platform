const jwt = require('jsonwebtoken');

const createProtectMiddleware = (database, jwtClient = jwt) => async (req, res, next) => {
    try {
        let token;

        // Token From header
        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }

        if (!token) {
            return res.status(401).json({ 
                success: false,
                message: 'Unauthorized token' 
            });
        }

        // verify token
        const decoded = jwtClient.verify(token, process.env.JWT_SECRET);

        // Get user from token
        const [users] = await database.query(
            'SELECT id, name, email, role, is_active FROM users WHERE id = ?',
            [decoded.id]
        );

        if (users.length === 0 || Number(users[0].is_active) !== 1) {
            return res.status(401).json({ 
                success: false,
                message: users.length === 0 ? 'User not Exist' : 'User account is inactive'
            });
        }

        req.user = users[0];
        next();

    } catch (error) {
        return res.status(401).json({ 
            success: false,
            message: 'Token invalid ya expired', 
        });
    }
};

let defaultProtect;
const protect = (req, res, next) => {
    if (!defaultProtect) {
        defaultProtect = createProtectMiddleware(require('../config/db'));
    }

    return defaultProtect(req, res, next);
};

// Role check middleware
const authorize = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ 
                success: false,
                message: `your role (${req.user.role}) not authorized to access this route` 
            });
        }
        next();
    };
};

module.exports = { protect, authorize, createProtectMiddleware };