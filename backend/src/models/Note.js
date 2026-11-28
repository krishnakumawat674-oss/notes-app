const mongoose = require('mongoose');

/**
 * Note schema — the core data of this app.
 * Concept: `user` is a reference (ObjectId) to a User document.
 * That relationship lets one user own many notes.
 */
const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: 120,
    },
    content: {
      type: String,
      default: '',
      trim: true,
      maxlength: 10000,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    pinned : {
      type : Boolean,
      default: false
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Note', noteSchema);
