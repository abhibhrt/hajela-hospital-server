import Gallery from '../models/gallery.model.js';
import { uploadBufferToCloudinary, deleteFromCloudinary } from '../configs/cloudinary.config.js';
import { photoValidation } from '../validators/gallery.validation.js';


export const uploadPhoto = async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ message: 'no file provided' });

        const result = await uploadBufferToCloudinary(req.file.buffer, { folder: 'gallery' });
        const newPhoto = new Gallery({
            url: result.secure_url,
            public_id: result.public_id,
            category: req.body.category || '',
            caption: req.body.caption || '',
            description: req.body.description || ''
        });

        await newPhoto.save();
        res.status(201).json(newPhoto);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


export const getAllPhotos = async (req, res) => {
    try {
        const photos = await Gallery.find().sort({ createdAt: -1 });
        res.json(photos);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


export const updateCaption = async (req, res) => {
    try {
        const { id } = req.params;
        const { category, caption, description } = req.body;
        const parsed = photoValidation.safeParse({ category, caption, description });
        console.log(parsed)
        if (!parsed.success) return res.status(400).json({ message: parsed.error.errors[0].message });

        const updated = await Gallery.findByIdAndUpdate(id, { category, caption, description }, { new: true });
        if (!updated) return res.status(404).json({ message: 'photo not found' });

        res.json(updated);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


export const deletePhoto = async (req, res) => {
    try {
        const { id } = req.params;
        const photo = await Gallery.findById(id);
        if (!photo) return res.status(404).json({ message: 'photo not found' });

        await deleteFromCloudinary(photo.public_id);
        await photo.deleteOne();

        res.json({ message: 'photo deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};