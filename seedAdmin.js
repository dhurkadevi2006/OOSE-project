const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

dotenv.config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/student-info-system');
    console.log('MongoDB connected for seeding...');

    // Check if any admin already exists
    const adminExists = await User.findOne({ role: 'Admin' });

    if (adminExists) {
      console.log('Admin already exists! Only one admin is allowed.');
      process.exit();
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);

    const admin = await User.create({
      name: 'System Admin',
      email: 'admin@educore.edu',
      password: hashedPassword,
      role: 'Admin'
    });

    console.log(`Admin created successfully! Email: ${admin.email}, Password: admin123`);
    process.exit();
  } catch (error) {
    console.error('Error seeding admin: ', error);
    process.exit(1);
  }
};

seedAdmin();
