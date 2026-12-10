const express = require('express');
const { createUser, findByUsername, verifyPassword } = require('../models/user');
const router = express.Router();

router.post('/register', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Missing fields' });
  if (findByUsername(username)) return res.status(409).json({ error: 'User exists' });
  const user = createUser(username, password);
  req.session.userId = user.id;
  res.json(user);
});

router.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = findByUsername(username);
  if (!user || !verifyPassword(user, password)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  req.session.userId = user.id;
  res.json({ id: user.id, username: user.username });
});

router.post('/logout', (req, res) => {
  req.session.destroy(() => res.json({ ok: true }));
});

module.exports = router;