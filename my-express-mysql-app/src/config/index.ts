import { config as dotenvConfig } from 'dotenv';
import mysqlConfig from './mysql';
import mongodbConfig from './mongodb';

dotenvConfig();

const dbConfig = process.env.DB_TYPE === 'mongodb' ? mongodbConfig : mysqlConfig;

export default {
  port: process.env.PORT || 3000,
  db: dbConfig,
};