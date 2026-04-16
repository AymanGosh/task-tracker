const express = require('express');
const db = require('../db');

const router = express.Router();

// A small helper: SQLite stores completed as 0/1 (integer).
// React expects true/false (boolean). This converts one row.
function toTask(row) {
  return { ...row, completed: row.completed === 1 };
}

// ─────────────────────────────────────────
// ROUTES
// ─────────────────────────────────────────

// GET /api/tasks
router.get('/', (req, res) => {
  const tasks = db.prepare('SELECT * FROM tasks').all();
  res.json(tasks.map(toTask));
});

// GET /api/tasks/:id
router.get('/:id', (req, res) => {
  const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(req.params.id);

  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  res.json(toTask(task));
});

// POST /api/tasks
router.post('/', (req, res) => {
  const { text } = req.body;

  if (!text || text.trim() === '') {
    return res.status(400).json({ error: 'Task text is required' });
  }

  const result = db.prepare('INSERT INTO tasks (text) VALUES (?)').run(text.trim());

  // result.lastInsertRowid is the id SQLite assigned to the new row
  const newTask = db.prepare('SELECT * FROM tasks WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(toTask(newTask));
});

// PUT /api/tasks/:id
router.put('/:id', (req, res) => {
  const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(req.params.id);

  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  const { text, completed } = req.body;

  if (text !== undefined) {
    if (text.trim() === '') {
      return res.status(400).json({ error: 'Task text cannot be empty' });
    }
    db.prepare('UPDATE tasks SET text = ? WHERE id = ?').run(text.trim(), req.params.id);
  }

  if (completed !== undefined) {
    if (typeof completed !== 'boolean') {
      return res.status(400).json({ error: 'completed must be true or false' });
    }
    // Store boolean as 1/0 for SQLite
    db.prepare('UPDATE tasks SET completed = ? WHERE id = ?').run(completed ? 1 : 0, req.params.id);
  }

  const updated = db.prepare('SELECT * FROM tasks WHERE id = ?').get(req.params.id);
  res.json(toTask(updated));
});

// DELETE /api/tasks/:id
router.delete('/:id', (req, res) => {
  const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(req.params.id);

  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  db.prepare('DELETE FROM tasks WHERE id = ?').run(req.params.id);
  res.status(204).send();
});

module.exports = router;
