const express = require('express');
const db = require('../db');
const { requireAuth } = require('../middleware/auth');
const router = express.Router({ mergeParams: true });

router.get('/', (req, res) => {
  const repo = db.prepare('SELECT * FROM repos WHERE name = ?').get(req.params.repoName);
  if (!repo) return res.status(404).json({ error: 'Repo not found' });
  res.json(db.prepare('SELECT * FROM issues WHERE repo_id = ?').all(repo.id));
});

router.post('/', requireAuth, (req, res) => {
  const repo = db.prepare('SELECT * FROM repos WHERE name = ?').get(req.params.repoName);
  if (!repo) return res.status(404).json({ error: 'Repo not found' });
  const { title, body } = req.body;
  const info = db.prepare(
    'INSERT INTO issues (repo_id, title, body, author_id) VALUES (?, ?, ?, ?)'
  ).run(repo.id, title, body, req.session.userId);
  res.json({ id: info.lastInsertRowid });
});

module.exports = router;