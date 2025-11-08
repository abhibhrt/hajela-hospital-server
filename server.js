import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { connectDB } from './configs/dbconnect.config.js';
import { cleanupExpiredStories } from './controllers/story.controller.js';
import { ensureDefaultAdmin } from './controllers/admin.controller.js';

// route imports
import adminRoutes from './routes/admin.route.js';
import appointmentRoutes from './routes/appointment.route.js';
import galleryRoutes from './routes/gallery.route.js';
import storyRoutes from './routes/story.route.js';

dotenv.config(); 

const app = express(); 

// middlewares
app.use(helmet());
app.use(cors({ origin: '*' }));
app.use(express.json());
app.use(morgan('dev'));

// routes
app.use('/api/admin', adminRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/stories', storyRoutes);

const port = process.env.PORT || 5000;

// server init 
const startServer = async () => {
  try {
    await connectDB();
    await ensureDefaultAdmin();
    await cleanupExpiredStories();
    app.listen(port, () => console.log(`api running: port - ${port}`));
  } catch (err) {
    console.error('server startup error', err);
    process.exit(1);
  }
};

startServer();