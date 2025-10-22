interface User {
    id: number;
    username: string;
    email: string;
    password: string;
}

interface DatabaseConfig {
    host: string;
    user: string;
    password: string;
    database: string;
}

interface MongoDBConfig {
    uri: string;
}

interface Config {
    mysql: DatabaseConfig;
    mongodb: MongoDBConfig;
}

export { User, DatabaseConfig, MongoDBConfig, Config };