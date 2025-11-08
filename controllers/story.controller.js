import Story from '../models/story.model.js';
import { uploadBufferToCloudinary, deleteFromCloudinary } from '../configs/cloudinary.config.js';

export const uploadStory = async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ message: 'no file provided' });

        const result = await uploadBufferToCloudinary(req.file.buffer, {
            folder: 'stories',
            resource_type: 'auto'
        });

        const expireAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

        const story = new Story({
            url: result.secure_url,
            public_id: result.public_id,
            resource_type: result.resource_type || 'image',
            expireAt,
            caption: req.body.caption || ''
        });

        await story.save();
        res.status(201).json(story);
    } catch (err) {
        console.error('story upload error', err);
        res.status(500).json({ message: 'failed to upload story' });
    }
};


export const getAllStories = async (req, res) => {
    try {
        const now = new Date();
        const stories = await Story.find({ expireAt: { $gt: now } }).sort({ createdAt: -1 });
        res.json(stories);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


export const deleteStory = async (req, res) => {
    try {
        const { id } = req.params;
        const story = await Story.findById(id);
        if (!story) return res.status(404).json({ message: 'story not found' });

        await deleteFromCloudinary(story.public_id, story.resource_type);
        await story.deleteOne();

        res.json({ message: 'story deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


export const cleanupExpiredStories = async () => {
    try {
        const now = new Date();
        const expiredStories = await Story.find({ expireAt: { $lte: now } });

        for (const story of expiredStories) {
            await deleteFromCloudinary(story.public_id, story.resource_type);
            await story.deleteOne();
        }

        if (expiredStories.length > 0) {
            console.log(`cleaned ${expiredStories.length} expired stories`);
        }
    } catch (err) {
        console.error('story cleanup error', err);
    }
};