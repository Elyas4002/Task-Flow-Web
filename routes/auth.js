import express from 'express';
import bcrypt from 'bcryptjs';
import passport from 'passport';
import User from '../models/user.js';

const router = express.Router();




// Register page
router.get('/register', (req, res) => {
    res.render('auth/register');
});

// Register user
router.post('/register', async (req, res) => {
    const hashed = await bcrypt.hash(req.body.password, 10);

    await User.create({
        username: req.body.username,
        password: hashed
    });

    res.redirect('/login');
});

// Login page
router.get('/login', (req, res) => {
    res.render('auth/login');
});

// Login process
router.post('/login',
    passport.authenticate('local', {
        successRedirect: '/',
        failureRedirect: '/login'
    })
);

// Logout
router.get('/logout', (req, res) => {
    req.logout(() => {
        res.redirect('/login');
    });
});

export default router;