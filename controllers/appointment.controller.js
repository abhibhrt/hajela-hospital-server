import Appointment from '../models/appointment.model.js';
import { generateAppointmentPDF } from '../utils/pdfgenerate.util.js';

export const bookAppointment = async (req, res) => {
    try {
        const { name, phone, email, date, type, message } = req.body;
        const appointmentDate = new Date(date);

        const startOfDay = new Date(appointmentDate.setHours(0, 0, 0, 0));
        const endOfDay = new Date(appointmentDate.setHours(23, 59, 59, 999));

        const existing = await Appointment.findOne({
            email,
            date: { $gte: startOfDay, $lte: endOfDay }
        });

        if (existing) {
            return res
                .status(429)
                .json({ success: false, message: 'you can only book one appointment per day' });
        }

        const appt = new Appointment({ name, phone, email, date: appointmentDate, type, message });
        await appt.save();

        res.status(201).json({ success: true, message: 'appointment booked', appointment: appt });
    } catch (err) {
        console.error('book appointment error', err.message);
        res.status(500).json({ success: false, message: 'internal server error' });
    }
};

export const getAllAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find().sort({ date: 1 });
        res.status(200).json({ success: true, data: appointments });
    } catch (err) {
        console.error('get appointments error', err.message);
        res.status(500).json({ success: false, message: 'internal server error' });
    }
};

export const downloadAppointmentPDF = async (req, res) => {
    try {
        const {
            name, phone, email, date, type
        } = req.body;

        const pdfBuffer = await generateAppointmentPDF({
            name,
            phone,
            email,
            date,
            type
        });

        res.set({
            'content-type': 'application/pdf',
            'content-disposition': 'attachment; filename=appointment.pdf',
        });
        res.send(pdfBuffer);
    } catch (err) {
        res.status(500).json({ error: 'failed to generate pdf' });
    }
}; 