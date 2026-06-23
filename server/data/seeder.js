import mongoose from 'mongoose';
import dotenv from 'dotenv';
import colors from 'colors';
import connectDB from '../config/db.js';
import Product from '../models/Product.js';
import User from '../models/User.js';
import products from './products.js';

dotenv.config();
await connectDB();

const seedData = async () => {
  try {
    await Product.deleteMany();
    await User.deleteMany();

    // Create admin user
    const admin = await User.create({
      name: 'LuxeAura Admin',
      email: 'admin@luxeaura.com',
      password: 'Admin@123',
      role: 'admin',
    });

    // Create sample user
    await User.create({
      name: 'Priya Sharma',
      email: 'priya@example.com',
      password: 'User@123',
      role: 'user',
    });

    // Seed products
    await Product.insertMany(products);

    console.log('✅ Data seeded successfully!'.green.bold);
    console.log('👤 Admin — Email: admin@luxeaura.com  Password: Admin@123'.cyan);
    console.log('👤 User  — Email: priya@example.com   Password: User@123'.cyan);
    process.exit(0);
  } catch (err) {
    console.error(`❌ Seeder error: ${err.message}`.red);
    process.exit(1);
  }
};

seedData();
