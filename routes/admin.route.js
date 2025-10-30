import express from 'express';
import { loginAdmin, updateAdminPassword } from '../controllers/admin.controller.js';
import { validateRequest } from '../middlewares/validator.middleware.js';
import { adminValidation } from '../validators/admin.validation.js';

const router = express.Router();

/* 
* Admin Login
*/

router.post('/signin', validateRequest(adminValidation), loginAdmin);

/*
* Update Admin Password
*/

router.put('/update-password', validateRequest(adminValidation), updateAdminPassword);

export default router;