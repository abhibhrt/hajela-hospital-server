import express from 'express';
import { bookAppointment, getAllAppointments } from '../controllers/appointment.controller.js';
import { validateRequest } from '../middlewares/validator.middleware.js';
import { appointmentValidation } from '../validators/appointment.validation.js';
import adminAccess from '../middlewares/auth.middleware.js';
import { downloadAppointmentPDF } from '../controllers/appointment.controller.js';

const router = express.Router();

/*
* Appointment Booking
*/

router.post('/book', validateRequest(appointmentValidation), bookAppointment);

/*
* Get All Appointments (Admin Only)
*/

router.get('/get-all', adminAccess, getAllAppointments);

/*
* Download Appointment PDF 
*/
router.post('/download-pdf', downloadAppointmentPDF);

export default router;