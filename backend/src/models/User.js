const mongoose = require('mongoose');

/**
 * User schema — who can own notes.
 * Concept: schemas define the shape of documents in a collection.
 * We store a passwordHash, never the plain password.
 */
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: 80,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: {
      type: String,
      required: [true, 'Password is required'],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
