const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false }, // stored hashed
    lastLogin: { type: Date, default: Date.now },
    loginCount: { type: Number, default: 1 },
  },
  { timestamps: true } // adds createdAt + updatedAt
);

module.exports = mongoose.models.User || mongoose.model('User', userSchema);
