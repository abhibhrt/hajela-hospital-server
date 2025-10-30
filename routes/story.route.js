import express from 'express';
import multer from 'multer';
import { uploadStory, getAllStories, deleteStory } from '../controllers/story.controller.js';
import adminAccess from '../middlewares/auth.middleware.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

/*
* public - get all active stories
*/

router.get('/', getAllStories);

/*
* admin - upload new story
*/

router.post('/upload', adminAccess, upload.single('file'), uploadStory);

/* 
* admin - delete story by id
*/

router.delete('/:id', adminAccess, deleteStory);

export default router;