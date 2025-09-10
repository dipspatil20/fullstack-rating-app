const express = require('express');
const router = express.Router();
const db = require('../db');
const auth = require('../middleware/auth');
const bcrypt = require('bcryptjs');

// Admin: Add a new user
router.post('/', auth, async (req, res) => {
    if (req.user.role !== 'System Administrator') {
        return res.status(403).json({ msg: 'Access denied' });
    }

    const { name, email, password, address, role } = req.body;

    try {
        const user = await db.query('SELECT * FROM users WHERE email = $1', [email]);
        if (user.rows.length > 0) {
            return res.status(400).json({ msg: 'User already exists' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = await db.query(
            'INSERT INTO users (name, email, password, address, role) VALUES ($1, $2, $3, $4, $5) RETURNING id, name, email, address, role',
            [name, email, hashedPassword, address, role]
        );

        res.json(newUser.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Admin: Get all users with filters
router.get('/', auth, async (req, res) => {
    if (req.user.role !== 'System Administrator') {
        return res.status(403).json({ msg: 'Access denied' });
    }

    const { name, email, address, role, sortBy, order } = req.query;
    let query = 'SELECT id, name, email, address, role FROM users WHERE 1=1';
    const queryParams = [];

    if (name) {
        queryParams.push(`%${name}%`);
        query += ` AND name ILIKE $${queryParams.length}`;
    }
    if (email) {
        queryParams.push(`%${email}%`);
        query += ` AND email ILIKE $${queryParams.length}`;
    }
    if (address) {
        queryParams.push(`%${address}%`);
        query += ` AND address ILIKE $${queryParams.length}`;
    }
    if (role) {
        queryParams.push(role);
        query += ` AND role = $${queryParams.length}`;
    }

    if (sortBy) {
        const validSortBy = ['name', 'email', 'address', 'role'];
        if (validSortBy.includes(sortBy)) {
            const sortOrder = order === 'desc' ? 'DESC' : 'ASC';
            query += ` ORDER BY ${sortBy} ${sortOrder}`;
        }
    }

    try {
        const users = await db.query(query, queryParams);
        res.json(users.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Update user password
router.put('/password', auth, async (req, res) => {
    const { password } = req.body;
    try {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        await db.query('UPDATE users SET password = $1 WHERE id = $2', [hashedPassword, req.user.id]);
        res.json({ msg: 'Password updated successfully' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;