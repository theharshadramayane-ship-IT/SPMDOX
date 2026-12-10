const express = require('express');
const { spawn } = require('child_process');
const { repoPath } = require('../git');
const router = express.Router();

// Basic info/refs handler for clone/fetch
router.get('/:name/info/refs', (req, res) => {
  const service = req.query.service;
  if (service !== 'git-upload-pack') {
    return res.status(400).send('Only upload-pack supported');
  }
  const repo = repoPath(req.params.name);
  res.set('Content-Type', 'application/x-git-upload-pack-advertisement');
  const proc = spawn('git', ['upload-pack', '--stateless-rpc', '--advertise-refs', repo]);
  proc.stdout.pipe(res);
  proc.stderr.on('data', d => console.error(d.toString()));
});

router.post('/:name/git-upload-pack', (req, res) => {
  const repo = repoPath(req.params.name);
  res.set('Content-Type', 'application/x-git-upload-pack-result');
  const proc = spawn('git', ['upload-pack', '--stateless-rpc', repo]);
  req.pipe(proc.stdin);
  proc.stdout.pipe(res);
});

module.exports = router;