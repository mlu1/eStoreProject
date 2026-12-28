const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const auth = express.Router();
const database = require('../Database');

const pool = database.connection.promise();
const JWT_SECRET = process.env.JWT_SECRET || 'estore_dev_secret_change_me';

const ensureUsersTable = async () => {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
            id INT NOT NULL AUTO_INCREMENT,
            name VARCHAR(120) NOT NULL,
            email VARCHAR(190) NOT NULL,
            phone VARCHAR(50) NOT NULL,
            passwordhash VARCHAR(255) NOT NULL,
            createdat TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (id),
            UNIQUE KEY users_email_unique (email)
        )
    `);
};

const sanitizeUser = (row) => ({
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone
});

const createToken = (user) => jwt.sign(
    {
        userId: user.id,
        email: user.email
    },
    JWT_SECRET,
    { expiresIn: '7d' }
);

auth.post('/signUp', async (req, res) => {
    const appData = { isError: false, data: {} };
    const { name, email, password, confirmPassword, phone } = req.body || {};

    if (!name || !email || !password || !confirmPassword || !phone) {
        appData.isError = true;
        appData.data = 'All fields are required.';
        return res.status(400).json(appData);
    }

    if (password !== confirmPassword) {
        appData.isError = true;
        appData.data = 'Password and confirm password must match.';
        return res.status(400).json(appData);
    }

    try {
        await ensureUsersTable();
        const [existingUsers] = await pool.query(
            'SELECT id FROM users WHERE email = ? LIMIT 1',
            [email.trim().toLowerCase()]
        );
        if (existingUsers.length > 0) {
            appData.isError = true;
            appData.data = 'Email already exists.';
            return res.status(409).json(appData);
        }

        const passwordhash = await bcrypt.hash(password, 10);
        const [result] = await pool.query(
            'INSERT INTO users (name, email, phone, passwordhash) VALUES (?, ?, ?, ?)',
            [name.trim(), email.trim().toLowerCase(), phone.trim(), passwordhash]
        );

        const user = {
            id: result.insertId,
            name: name.trim(),
            email: email.trim().toLowerCase(),
            phone: phone.trim()
        };
        appData.data = {
            user,
            token: createToken(user)
        };
        return res.status(201).json(appData);
    } catch (error) {
        console.log('Auth signup error:', error);
        appData.isError = true;
        appData.data = error;
        return res.status(500).json(appData);
    }
});

auth.post('/signIn', async (req, res) => {
    const appData = { isError: false, data: {} };
    const { email, password } = req.body || {};
    if (!email || !password) {
        appData.isError = true;
        appData.data = 'Email and password are required.';
        return res.status(400).json(appData);
    }

    try {
        await ensureUsersTable();
        const [users] = await pool.query(
            'SELECT id, name, email, phone, passwordhash FROM users WHERE email = ? LIMIT 1',
            [email.trim().toLowerCase()]
        );
        if (users.length === 0) {
            appData.isError = true;
            appData.data = 'Invalid email or password.';
            return res.status(401).json(appData);
        }

        const isMatch = await bcrypt.compare(password, users[0].passwordhash);
        if (!isMatch) {
            appData.isError = true;
            appData.data = 'Invalid email or password.';
            return res.status(401).json(appData);
        }

        const user = sanitizeUser(users[0]);
        appData.data = {
            user,
            token: createToken(user)
        };
        return res.status(200).json(appData);
    } catch (error) {
        console.log('Auth signin error:', error);
        appData.isError = true;
        appData.data = error;
        return res.status(500).json(appData);
    }
});

module.exports = auth;
