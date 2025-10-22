import mysql from 'mysql2/promise';
import { createConnection } from 'mysql2/promise';
import { mysqlConfig } from '../config/mysql';
import { mongodbConfig } from '../config/mongodb';
import { MongoClient } from 'mongodb';

export const connectToDatabase = async () => {
    if (process.env.DB_TYPE === 'mysql') {
        const connection = await createConnection(mysqlConfig);
        console.log('Connected to MySQL database');
        return connection;
    } else if (process.env.DB_TYPE === 'mongodb') {
        const client = new MongoClient(mongodbConfig.uri);
        await client.connect();
        console.log('Connected to MongoDB database');
        return client.db(mongodbConfig.dbName);
    } else {
        throw new Error('Unsupported database type');
    }
};