const express = require('express');
const MenuItem = require('../models/MenuItem');
const Order = require('../models/Order');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

const router = express.Router();

router.post('/', auth, async (req, res) => {
  try {
    const items = req.body.items || [];
    const { deliveryAddress, paymentMethod } = req.body;

    if (!items.length) {
      return res.status(400).json({ message: 'Order must include at least one item.' });
    }

    if (!deliveryAddress || !deliveryAddress.fullName || !deliveryAddress.phone || !deliveryAddress.addressLine || !deliveryAddress.city || !deliveryAddress.pincode) {
      return res.status(400).json({ message: 'Complete delivery address is required.' });
    }

    if (!['Cash on Delivery', 'UPI on Delivery', 'Card on Delivery'].includes(paymentMethod)) {
      return res.status(400).json({ message: 'Valid payment method is required.' });
    }

    const ids = items.map(item => item.menuItemId);
    const menuItems = await MenuItem.find({ _id: { $in: ids }, isAvailable: true });
    const menuMap = new Map(menuItems.map(item => [item._id.toString(), item]));

    let totalPrice = 0;
    const orderItems = [];

    for (const item of items) {
      const menuItem = menuMap.get(item.menuItemId);
      const quantity = Number(item.quantity);

      if (!menuItem || !quantity || quantity < 1) {
        return res.status(400).json({ message: 'Order contains an invalid item.' });
      }

      totalPrice += menuItem.price * quantity;
      orderItems.push({ menuItemId: menuItem._id, quantity });
    }

    const order = await Order.create({
      userId: req.user.id,
      items: orderItems,
      totalPrice,
      deliveryAddress,
      paymentMethod,
      status: 'pending'
    });

    const populatedOrder = await order.populate('items.menuItemId');
    res.status(201).json(populatedOrder);
  } catch (error) {
    res.status(500).json({ message: 'Failed to place order.', error: error.message });
  }
});

router.get('/my', auth, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id })
      .populate('items.menuItemId')
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Failed to load orders.', error: error.message });
  }
});

router.get('/', auth, admin, async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('userId', 'name email')
      .populate('items.menuItemId')
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Failed to load all orders.', error: error.message });
  }
});

router.put('/:id/status', auth, admin, async (req, res) => {
  try {
    const { status } = req.body;
    if (!['pending', 'preparing', 'delivered'].includes(status)) {
      return res.status(400).json({ message: 'Invalid order status.' });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    ).populate('userId', 'name email').populate('items.menuItemId');

    if (!order) {
      return res.status(404).json({ message: 'Order not found.' });
    }

    res.json(order);
  } catch (error) {
    res.status(400).json({ message: 'Failed to update order status.', error: error.message });
  }
});

module.exports = router;
