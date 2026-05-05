import express from 'express';
import Task from '../models/tasks.js';

const router = express.Router();

// GET all
router.get('/tasks', async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
});

// GET one
router.get('/tasks/:id', async (req, res) => {
    const task = await Task.findById(req.params.id);
    res.json(task);
});

// CREATE
router.post('/tasks', async (req, res) => {
    const task = await Task.create(req.body);
    res.json(task);
});

// UPDATE
router.put('/tasks/:id', async (req, res) => {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(task);
});

// DELETE
router.delete('/tasks/:id', async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
});

export default router;