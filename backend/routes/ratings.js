const express = require('express');
const router = express.Router();
const db = require('../db');
const auth = require('../middleware/auth');

// Submit or update a rating
router.post('/:storeId', auth, async (req, res) => {
    const { rating } = req.body;
    const { storeId } = req.params;
    const userId = req.user.id;

    if (rating < 1 || rating > 5) {
        return res.status(400).json({ msg: 'Rating must be between 1 and 5' });
    }

    try {
        const existingRating = await db.query(
            'SELECT * FROM ratings WHERE user_id = $1 AND store_id = $2',
            [userId, storeId]
        );

        if (existingRating.rows.length > 0) {
            // Update existing rating
            const updatedRating = await db.query(
                'UPDATE ratings SET rating = $1 WHERE user_id = $2 AND store_id = $3 RETURNING *',
                [rating, userId, storeId]
            );
            res.json(updatedRating.rows[0]);
        } else {
            // Insert new rating
            const newRating = await db.query(
                'INSERT INTO ratings (user_id, store_id, rating) VALUES ($1, $2, $3) RETURNING *',
                [userId, storeId, rating]
            );
            res.json(newRating.rows[0]);
        }
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Store Owner: Get ratings for their store
router.get('/store/:storeId', auth, async (req, res) => {
    if (req.user.role !== 'Store Owner') {
        return res.status(403).json({ msg: 'Access denied' });
    }

    const { storeId } = req.params;

    try {
        const ratings = await db.query(
            'SELECT u.name, u.email, r.rating FROM ratings r JOIN users u ON r.user_id = u.id WHERE r.store_id = $1',
            [storeId]
        );
        res.json(ratings.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;