require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const connectDB = require('./config/db');

const users = [
  {
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'password123',
    role: 'admin',
    bio: 'Platform administrator',
  },
  {
    name: 'Student User',
    email: 'student@example.com',
    password: 'password123',
    role: 'student',
    skills: ['React', 'Node.js'],
    interests: ['AI', 'Sustainability'],
    bio: 'Computer Science student passionate about research.',
  },
  {
    name: 'Mentor User',
    email: 'mentor@example.com',
    password: 'password123',
    role: 'mentor',
    skills: ['Machine Learning', 'Data Science'],
    interests: ['AI Ethics'],
    bio: 'Research professor with 10 years experience.',
  },
];

const seedData = async () => {
  try {
    await connectDB();

    await User.deleteMany();
    await User.insertMany(users);

    console.log('Data Seeded Successfully');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

seedData();
