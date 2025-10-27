const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true // Each username must be unique
  },
  email: {
    type: String,
    required: true,
    unique: true // Each email must be unique
  },
  password: {
    type: String,
    required: true
  },
  totalQuestionsSolved: {
    type: Number,
    default: 0 // Start everyone at 0 questions solved
  }
  
}, { timestamps: true }); // Automatically adds 'createdAt' and 'updatedAt' fields

const User = mongoose.model('User', userSchema);

module.exports = User;