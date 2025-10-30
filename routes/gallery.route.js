import express from 'express';
import multer from 'multer';
import { uploadPhoto, getAllPhotos, updateCaption, deletePhoto } from '../controllers/gallery.controller.js';
import adminAccess from '../middlewares/auth.middleware.js';
 
const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

/*
* Public Routes - get all gallery photos
*/ 

router.get('/', getAllPhotos);

/*
* Admin Routes - upload new photo
*/

router.post('/upload', adminAccess, upload.single('file'), uploadPhoto);

/*
* Admin Routes - update caption
*/

router.put('/:id', adminAccess, updateCaption);

/*
* Admin Routes - delete photo
*/

router.delete('/:id', adminAccess, deletePhoto);

export default router;