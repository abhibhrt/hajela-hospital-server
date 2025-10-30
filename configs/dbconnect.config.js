import mongoose from 'mongoose';

export const connectDB = async () => {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
        console.error('mongo uri not found in environment variables');
        process.exit(1);
    }

    try {
        await mongoose.connect(mongoUri, {
            serverSelectionTimeoutMS: 10000,
            maxPoolSize: 10
        });
        console.log('database connected successfully');
    } catch (err) {
        console.error('database connection failed', err.message);
        process.exit(1);
    }

    mongoose.connection.on('disconnected', () => {
        console.error('database disconnected');
    });

    mongoose.connection.on('error', err => {
        console.error('database error', err.message);
    });
};