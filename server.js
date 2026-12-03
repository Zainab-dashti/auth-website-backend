require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

// Allow your frontend URL(s) - comma separated, NO trailing slash
const allowed = (process.env.CLIENT_URL || '').split(',').map((s) => s.trim());
app.use(cors({ origin: (origin, cb) => (!origin || allowed.includes(origin) ? cb(null, true) : cb(new Error('Not allowed by CORS'))) }));
app.use(express.json());

// Cached connection (important for Vercel serverless)
let connecting;
const connectDB = () => {
  if (mongoose.connection.readyState === 1) return Promise.resolve();
  if (!connecting) connecting = mongoose.connect(process.env.MONGO_URI).catch((e) => { connecting = null; throw e; });
  return connecting;
};

app.use(async (req, res, next) => {
  try { await connectDB(); next(); }
  catch (e) { console.error(e.message); res.status(500).json({ message: 'Database connection failed' }); }
});

app.get('/', (req, res) => res.json({ message: 'Auth API is running' }));
app.use('/api/auth', require('./routes/auth'));

// Local only - Vercel imports the exported app instead
if (require.main === module) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}

module.exports = app;
