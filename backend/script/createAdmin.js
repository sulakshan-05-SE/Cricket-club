import dotenv from 'dotenv';
import bcrypt from 'bcrypt';
import connectDB from '../utils/db.js';
import Admin from '../models/adminModel.js';

dotenv.config();

const createAdmin = async (email, password) => {
  try {
    await connectDB();

    // Check if admin exists
    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      console.log('Admin already exists with this email.');
      process.exit(0);
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // Create new admin
    const newAdmin = new Admin({ email, passwordHash });
    await newAdmin.save();

    console.log('Admin created successfully:', newAdmin.email);
    process.exit(0);
  } catch (error) {
    console.error('Error creating admin:', error.message);
    process.exit(1);
  }
};

// Usage example: node createAdmin.js admin@example.com myPassword123
const [,, email, password] = process.argv;

if (!email || !password) {
  console.log('Usage: node createAdmin.js <email> <password>');
  process.exit(1);
}

createAdmin(email, password);
