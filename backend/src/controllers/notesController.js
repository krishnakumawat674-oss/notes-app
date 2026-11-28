const Note = require('../models/Note');

/**
 * GET /api/notes — list only the current user's notes
 * Concept: CRUD "Read" — always filter by owner so users never see each other's data.
 */
async function getNotes(req, res, next) {
  try {
    const notes = await Note.find({ user: req.user.id }).sort({ updatedAt: -1 });
    res.json({ notes });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/notes/:id
 */
async function getNote(req, res, next) {
  try {
    const note = await Note.findOne({ _id: req.params.id, user: req.user.id });
    if (!note) {
      return res.status(404).json({ message: 'Note not found.' });
    }
    res.json({ note });
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/notes — Create
 * Body: { title, content }
 */
async function createNote(req, res, next) {
  try {
    const { title, content } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: 'Title is required.' });
    }

    if(!content || !content.trim()) {
      return res.status(400).json({message : "Content is required"})
    }
    const note = await Note.create({
      title: title.trim(),
      content: content ? content.trim() : '',
      user: req.user.id,
    });

    res.status(201).json({ note });
  } catch (error) {
    next(error);
  }
}

/**
 * PUT /api/notes/:id — Update
 */
async function updateNote(req, res, next) {
  try {
    const { title, content,pinned } = req.body;
    const note = await Note.findOne({ _id: req.params.id, user: req.user.id });

    if (!note) {
      return res.status(404).json({ message: 'Note not found.' });
    }

    if (title !== undefined) {
      if (!title.trim()) {
        return res.status(400).json({ message: 'Title cannot be empty.' });
      }
      note.title = title.trim();
    }

    if (content !== undefined) {
      if(!content.trim()) {
        return res.status(400).json({message : "Content cannot be empty"})
      }
      note.content = content.trim();
    }

    if(pinned !== undefined) {
      if(typeof pinned !== 'boolean') {
        return res.status(400).json({message : "Pinned must be a boolean"})
      }
      note.pinned = pinned;
    }


    await note.save();
    res.json({ note });
  } catch (error) {
    next(error);
  }
}

/**
 * DELETE /api/notes/:id — Delete
 */
async function deleteNote(req, res, next) {
  try {
    const note = await Note.findOneAndDelete({ _id: req.params.id, user: req.user.id });

    if (!note) {
      return res.status(404).json({ message: 'Note not found.' });
    }

    res.json({ message: 'Note deleted.', id: note._id });
  } catch (error) {
    next(error);
  }
}

module.exports = { getNotes, getNote, createNote, updateNote, deleteNote };
