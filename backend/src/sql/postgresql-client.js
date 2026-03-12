import {Pool} from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const connection = new Pool({
    host: 'localhost',
    port: 5432,
    user: 'postgres',
    password: process.env.PG_PASSWORD,
    database: 'test',
    max:10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
});

try{
    connection.connect();
    console.log('Connected to PostgreSQL database successfully!');
}catch(err){
    console.error('Error connecting to PostgreSQL:', err);
}

export default connection;