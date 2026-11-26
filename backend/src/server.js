require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const notesRoutes = require('./routes/notesRoutes');
const errorHandler = require('./middleware/errorHandler');
const path = require('path');


/**
 * Entry point for the API.
 *
 * Request flow (learn this — interview favorite):
 * Client → CORS → JSON body parser → route → middleware (auth) → controller → DB → JSON response
 */

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173',
  })
);

// __dirname is backend/src, so go up one level to backend/public
app.use("/public", express.static(path.join(__dirname, "..", "public")));

app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ ok: true, message: 'Notes API is running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/notes', notesRoutes);

app.use(errorHandler);

async function start() {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err.message);
  process.exit(1);
});
