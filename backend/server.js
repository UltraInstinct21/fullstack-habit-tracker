require('dotenv').config();
const cookieParser = require('cookie-parser');
const cors = require('cors');
const express = require('express');
const session = require('express-session');
const passport = require('passport');

const { connectDB } = require('./config/db');
const { getAllowedOrigins, isProductionRequest } = require('./config/env');
require('./config/passport');

const authRoutes = require('./routes/auth.routes');
const habitRoutes = require('./routes/habits.routes');
const adminRoutes = require('./routes/admin.routes');

const app = express();
const port = process.env.PORT || 3000;

app.set('trust proxy', 1);

app.use(cors({
  origin(origin, callback) {
    if (!origin) return callback(null, true);
    const allowed = getAllowedOrigins();
    if (allowed.includes(origin.replace(/\/+$/, ''))) {
      return callback(null, true);
    }
    return callback(new Error(`Origin ${origin} not allowed by CORS`));
  },
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(session({
  secret: process.env.SESSION_SECRET || 'keyboard cat',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: isProductionRequest(),
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));

app.use(passport.initialize());
app.use(passport.session());

app.get('/health', (req, res) => {
  res.json({ ok: true });
});

app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    console.error(JSON.stringify({ message: 'Database connection failed', error: err.message }));
    res.status(503).json({ message: 'Database connection unavailable' });
  }
});

app.use('/auth', authRoutes);
app.use('/api/habits', habitRoutes);
app.use('/api/admin', adminRoutes);

app.use((err, req, res, next) => {
  console.error(JSON.stringify({
    message: 'Express error',
    method: req.method,
    path: req.path,
    error: err?.message || String(err),
    stack: err?.stack
  }));
  if (res.headersSent) return next(err);
  res.status(err?.status || 500).json({ message: err?.message || 'Internal Server Error' });
});

if (require.main === module) {
  connectDB()
    .then(() => console.log('Connected!'))
    .catch((err) => console.error('Initial MongoDB connection failed:', err.message));

  app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
  });
}

module.exports = app;