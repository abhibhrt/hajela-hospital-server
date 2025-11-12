import { v2 as cloudinary } from 'cloudinary';
import streamifier from 'streamifier';
import dotenv from 'dotenv';

dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true
});

export const uploadBufferToCloudinary = (buffer, options = {}) => {
  return new Promise((resolve, reject) => {
    try {
      const stream = cloudinary.uploader.upload_stream(
        { resource_type: 'auto', folder: options.folder || 'gallery', ...options },
        (error, result) => {
          if (error) return reject(error);
          resolve(result); 
        }
      );
      streamifier.createReadStream(buffer).pipe(stream);
    } catch (err) {
      reject(err);
    }
  });
};

export const deleteFromCloudinary = async (publicId, resourceType = 'image') => {
  if (!publicId) throw new Error('public id is required');
  return cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
};

export { cloudinary };