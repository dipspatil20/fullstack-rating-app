const express = require('express');
const router = express.Router();
const db = require('../db');
const auth = require('../middleware/auth');

// Admin: Add a new store
router.post('/', auth, async (req, res) => {
    if (req.user.role !== 'System Administrator') {
        return res.status(403).json({ msg: 'Access denied' });
    }

    const { name, email, address } = req.body;

    try {
        const store = await db.query('SELECT * FROM stores WHERE email = $1', [email]);
        if (store.rows.length > 0) {
            return res.status(400).json({ msg: 'Store already exists' });
        }

        const newStore = await db.query(
            'INSERT INTO stores (name, email, address) VALUES ($1, $2, $3) RETURNING *',
            [name, email, address]
        );

        res.json(newStore.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Get all stores with search
router.get('/', auth, async (req, res) => {
    const { name, address, sortBy, order } = req.query;
    let query = `
        SELECT s.id, s.name, s.address, COALESCE(AVG(r.rating), 0) as overall_rating, 
               (SELECT rating FROM ratings WHERE user_id = $1 AND store_id = s.id) as user_submitted_rating
        FROM stores s
        LEFT JOIN ratings r ON s.id = r.store_id
        WHERE 1=1
    `;
    const queryParams = [req.user.id];

    if (name) {
        queryParams.push(`%${name}%`);
        query += ` AND s.name ILIKE $${queryParams.length}`;
    }
    if (address) {
        queryParams.push(`%${address}%`);
        query += ` AND s.address ILIKE $${queryParams.length}`;
    }

    query += ' GROUP BY s.id';

    if (sortBy) {
        const validSortBy = ['name', 'address', 'overall_rating'];
        if (validSortBy.includes(sortBy)) {
            const sortOrder = order === 'desc' ? 'DESC' : 'ASC';
            query += ` ORDER BY ${sortBy} ${sortOrder}`;
        }
    }

    try {
        const stores = await db.query(query, queryParams);
        res.json(stores.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;