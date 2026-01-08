const express = require('express');
const router = express.Router();

// GET all categories
router.get('/', (req, res) => {
    res.json({ message: 'Get all categories' });
});

// GET single category
router.get('/:id', (req, res) => {
    res.json({ message: `Get category ${req.params.id}` });
});

// POST new category
router.post('/', (req, res) => {
    res.json({ message: 'Create new category' });
});

module.exports = router;
