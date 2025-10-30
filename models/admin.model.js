import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const adminSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            unique: true,
            required: true,
            lowercase: true,
            trim: true
        },
        password: {
            type: String,
            required: true
        },
        role: {
            type: String,
            enum: ['admin'],
            default: 'admin'
        }
    },
    { timestamps: true }
);

adminSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (err) {
        next(err);
    }
});

adminSchema.methods.verifyPassword = async function (password) {
    const isMatch = await bcrypt.compare(password, this.password);
    console.log("Comparing passwords:", password, this.password);
    console.log("Password verification result:", isMatch);
    return isMatch;
};

export default mongoose.model('admin', adminSchema); 