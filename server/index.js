require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const MenuItem = require('./models/MenuItem');

const authRoutes = require('./routes/auth');
const menuRoutes = require('./routes/menu');
const orderRoutes = require('./routes/orders');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/restauranthub';

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use('/api/auth', authRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/orders', orderRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', app: 'RestaurantHub' });
});

async function seedDatabase() {
  const adminEmail = 'admin@restauranthub.com';
  const userEmail = 'user@restauranthub.com';

  const adminExists = await User.findOne({ email: adminEmail });
  if (!adminExists) {
    await User.create({
      name: 'RestaurantHub Admin',
      email: adminEmail,
      password: await bcrypt.hash('admin123', 10),
      role: 'admin'
    });
  }

  const userExists = await User.findOne({ email: userEmail });
  if (!userExists) {
    await User.create({
      name: 'Sample User',
      email: userEmail,
      password: await bcrypt.hash('user123', 10),
      role: 'user'
    });
  }

  const menuCount = await MenuItem.countDocuments();
  if (menuCount === 0) {
    await MenuItem.insertMany([
      {
        name: 'Crispy Paneer Bites',
        description: 'Golden paneer cubes with a tangy herb dip.',
        price: 299,
        category: 'Starters',
        imageUrl: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80',
        isAvailable: true
      },
      {
        name: 'Garlic Herb Bruschetta',
        description: 'Toasted bread with tomato, basil, garlic, and olive oil.',
        price: 160,
        category: 'Starters',
        imageUrl: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?auto=format&fit=crop&w=900&q=80',
        isAvailable: true
      },
      {
        name: 'Butter Chicken Bowl',
        description: 'Creamy tomato chicken curry served with steamed basmati rice.',
        price: 850,
        category: 'Main Course',
        imageUrl: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=80',
        isAvailable: true
      },
      {
        name: 'Garden Veggie Pasta',
        description: 'Penne tossed with seasonal vegetables and roasted tomato sauce.',
        price: 260,
        category: 'Main Course',
        imageUrl: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80',
        isAvailable: true
      },
      {
        name: 'Mango Mint Cooler',
        description: 'Fresh mango, mint, lime, and sparkling water over ice.',
        price: 140,
        category: 'Drinks',
        imageUrl: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=80',
        isAvailable: true
      },
      {
        name: 'Iced Masala Chai',
        description: 'Spiced black tea chilled with milk and a touch of honey.',
        price: 110,
        category: 'Drinks',
        imageUrl: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=80',
        isAvailable: true
      },
      {
        name: 'Chocolate Lava Cake',
        description: 'Warm chocolate cake with a molten center and vanilla cream.',
        price: 220,
        category: 'Desserts',
        imageUrl: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=900&q=80',
        isAvailable: true
      },
      {
        name: 'Classic Gulab Jamun',
        description: 'Soft milk dumplings soaked in fragrant cardamom syrup.',
        price: 180,
        category: 'Desserts',
        imageUrl: 'https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?auto=format&fit=crop&w=900&q=80',
        isAvailable: true
      }
    ]);
  }
}

mongoose.connect(MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    await seedDatabase();
    console.log('Seed data ready');
    app.listen(PORT, () => console.log(`RestaurantHub server running on port ${PORT}`));
  })
  .catch(error => {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  });
