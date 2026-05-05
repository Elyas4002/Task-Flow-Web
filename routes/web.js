import express from 'express';
import Task from '../models/tasks.js';

const router = express.Router();

// Home
router.get('/', async (req, res) => {
    const tasks = await Task.find();
    res.render('tasks/index', { tasks });
});

// Create form
router.get('/create', (req, res) => {
    res.render('tasks/create');
});

// Create task
router.post('/create', async (req, res) => {
    await Task.create(req.body);
    res.redirect('/');
});

// Edit form
router.get('/edit/:id', async (req, res) => {
    const task = await Task.findById(req.params.id);
    res.render('tasks/edit', { task });
});

// Update
router.post('/edit/:id', async (req, res) => {
    await Task.findByIdAndUpdate(req.params.id, {
        title: req.body.title,
        description: req.body.description,
        status: req.body.status
    });

    res.redirect('/');
});

// Delete
router.post('/delete/:id', async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.redirect('/');
});

function isAuth(req, res, next) {
    if (req.isAuthenticated()) return next();
    res.redirect('/login');
}

// Example:
router.get('/', isAuth, async (req, res) => {
    const tasks = await Task.find();
    res.render('tasks/index', { tasks });
});

export default router;