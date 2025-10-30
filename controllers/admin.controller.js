import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Admin from '../models/admin.model.js';

const adminMain = {
    username: 'supriyahajela',
    password: 'Admin@123',
    role: 'admin'
};

export const ensureDefaultAdmin = async () => {
    try { 
        const existing = await Admin.findOne({ username: adminMain.username }) || null;
        if (existing) return;

        const admin = new Admin(adminMain); 

        await admin.save();
        console.log('default admin created');

    } catch (err) { 
        console.error('failed to ensure default admin', err.message);
    }
};

export const loginAdmin = async (req, res) => {
    try {
        const { username, password } = req.validatedBody;
        const admin = await Admin.findOne({ username });
        if (!admin) return res.status(404).json({ success: false, message: 'admin not found' });

        const valid = await admin.verifyPassword(password);
        if (!valid) return res.status(401).json({ success: false, message: 'wrong password' });

        const token = jwt.sign(
            { id: admin._id, username: admin.username, role: admin.role },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.status(200).json({
            success: true,
            message: 'login successful',
            token
        });
    } catch (err) {
        console.error('login error', err.message);
        res.status(500).json({ success: false, message: 'internal server error' });
    }
};

export const updateAdminPassword = async (req, res) => {
    try {
        const { username, oldPassword, newPassword } = req.body;

        if (!username) return res.status(401).json({ success: false, message: 'unauthorized' });

        const admin = await Admin.findOne({ username });
        if (!admin) return res.status(404).json({ success: false, message: 'admin not found' });

        const valid = await admin.verifyPassword(oldPassword);
        if (!valid) return res.status(401).json({ success: false, message: 'invalid credentials' });

        const salt = await bcrypt.genSalt(10);
        admin.password = await bcrypt.hash(newPassword, salt);
        await admin.save();

        res.status(200).json({ success: true, message: 'password updated successfully' });
    } catch (err) {
        console.error('update password error', err.message);
        res.status(500).json({ success: false, message: 'internal server error' });
    }
};