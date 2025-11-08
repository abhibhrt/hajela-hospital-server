import jwt from 'jsonwebtoken';

const adminAccess = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) return res.status(401).json({ success: false, message: 'authorization required' });

        const token = authHeader.split(' ')[1];
        if (!token) return res.status(401).json({ success: false, message: 'invalid token format' });

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (!decoded || decoded.role !== 'admin')
            return res.status(403).json({ success: false, message: 'forbidden' });

        req.admin = decoded; 
        next();
    } catch (err) {
        console.error('admin access error', err.message);
        return res.status(401).json({ success: false, message: 'invalid or expired token' });
    }
};

export default adminAccess;