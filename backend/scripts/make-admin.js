require('dotenv').config();
const mongoose = require('mongoose');
const Users = require('../models/users.model.js');
const connectDB = require('../config/db.js');

const email = process.argv[2];
if (!email) throw new Error('Usage: npm run make-admin -- user@example.com');
(async () => { await connectDB(); const user = await Users.findOneAndUpdate({ email }, { role: 'admin' }, { new: true }); if (!user) throw new Error('User not found'); console.log(`Admin role granted to ${user.email}`); await mongoose.disconnect(); })().catch((error) => { console.error(error.message); process.exitCode = 1; });
