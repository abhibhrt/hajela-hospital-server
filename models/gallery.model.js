import mongoose from 'mongoose';

const gallerySchema = new mongoose.Schema(
    {
        caption: {
            type: String,
            trim: true,
            maxlength: 200
        },
        url: {
            type: String,
            required: true,
            trim: true
        },
        public_id: {
            type: String,
            required: true,
            trim: true
        },
        uploadedAt: {
            type: Date,
            default: Date.now
        }
    },
    { timestamps: true }
);

export default mongoose.model('gallery', gallerySchema);