require('dotenv').config();
const mysql = require('mysql2')

const connection = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'estore',
    port: Number(process.env.DB_PORT || 3306),
    allowPublicKeyRetrieval: true,
    multipleStatements:true
   });


module.exports.connection = connection;

