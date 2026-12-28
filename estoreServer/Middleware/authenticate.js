const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'estore_dev_secret_change_me';

const authenticate = (req, res, next) => {
    const appData = { isError: false, data: {} };
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;

    if (!token) {
        appData.isError = true;
        appData.data = 'Authentication token is missing.';
        return res.status(401).json(appData);
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = {
            id: decoded.userId,
            email: decoded.email
        };
        return next();
    } catch (error) {
        appData.isError = true;
        appData.data = 'Invalid or expired authentication token.';
        return res.status(401).json(appData);
    }
};

module.exports = authenticate;
