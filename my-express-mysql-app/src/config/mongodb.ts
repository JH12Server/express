import { MongoClient } from 'mongodb';
import { config } from './index';

const mongoUrl = config.mongodb.url;

export const connectToMongoDB = async () => {
    try {
        const client = new MongoClient(mongoUrl);
        await client.connect();
        console.log('Connected to MongoDB');
        return client;
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
        throw error;
    }
};