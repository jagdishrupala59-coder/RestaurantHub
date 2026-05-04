const express = require('express');
const MenuItem = require('../models/MenuItem');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const items = await MenuItem.find().sort({ category: 1, name: 1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: 'Failed to load menu.', error: error.message });
  }
});

router.get('/:category', async (req, res) => {
  try {
    const items = await MenuItem.find({ category: req.params.category }).sort({ name: 1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: 'Failed to load category.', error: error.message });
  }
});

router.post('/', auth, admin, async (req, res) => {
  try {
    const item = await MenuItem.create(req.body);
    res.status(201).json(item);
  } catch (error) {
    res.status(400).json({ message: 'Failed to add menu item.', error: error.message });
  }
});

router.put('/:id', auth, admin, async (req, res) => {
  try {
    const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!item) {
      return res.status(404).json({ message: 'Menu item not found.' });
    }

    res.json(item);
  } catch (error) {
    res.status(400).json({ message: 'Failed to update menu item.', error: error.message });
  }
});

router.delete('/:id', auth, admin, async (req, res) => {
  try {
    const item = await MenuItem.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Menu item not found.' });
    }

    res.json({ message: 'Menu item deleted.' });
  } catch (error) {
    res.status(400).json({ message: 'Failed to delete menu item.', error: error.message });
  }
});

module.exports = router;
