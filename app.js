import express from 'express';
import mongoose from 'mongoose';
import apiRoutes from './routes/api.js';
import webRoutes from './routes/web.js';
import authRoutes from './routes/auth.js';
import session from 'express-session';
import passport from './config/passport.js';

const app = express();

// =====================
// View engine
// =====================
app.set('view engine', 'ejs');

// =====================
// Middleware
// =====================
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// =====================
// Session (MUST BE BEFORE PASSPORT)
// =====================
app.use(session({
    secret: 'secret',
    resave: false,
    saveUninitialized: false
}));

// =====================
// Passport (AFTER session)
// =====================
app.use(passport.initialize());
app.use(passport.session());

// =====================
// Routes
// =====================
app.use('/api', apiRoutes);
app.use('/', authRoutes);
app.use('/', webRoutes);

// =====================
// MongoDB
// =====================
mongoose.connect('mongodb://localhost:27017/taskdb')
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err));

// =====================
// Start server
// =====================
app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});