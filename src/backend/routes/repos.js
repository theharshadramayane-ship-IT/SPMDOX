const express = require('express');
const { requireAuth } = require('../middleware/auth');
const { createBareRepo, repoExists, listBranches, listCommits, listFiles } = require('../git');
const { createRepoRecord, findRepo, listReposByOwner } = require('../models/repo');
const router = express.Router();

router.post('/', requireAuth, async (req, res) => {
  const { name, isPrivate } = req.body;
  if (!name) return res.status(400).json({ error: 'Name required' });
  if (repoExists(name)) return res.status(409).json({ error: 'Repo exists' });
  await createBareRepo(name);
  const repo = createRepoRecord(name, req.session.userId, isPrivate);
  res.json(repo);
});

router.get('/', requireAuth, (req, res) => {
  res.json(listReposByOwner(req.session.userId));
});

router.get('/:name', async (req, res) => {
  const repo = findRepo(req.params.name);
  if (!repo) return res.status(404).json({ error: 'Not found' });
  res.json(repo);
});

router.get('/:name/branches', async (req, res) => {
  try { res.json(await listBranches(req.params.name)); }
  catch (e) { res.status(404).json({ error: e.message }); }
});

router.get('/:name/commits', async (req, res) => {
  try { res.json(await listCommits(req.params.name)); }
  catch (e) { res.status(404).json({ error: e.message }); }
});

router.get('/:name/files', async (req, res) => {
  try { res.json(await listFiles(req.params.name)); }
  catch (e) { res.status(404).json({ error: e.message }); }
});

module.exports = router;