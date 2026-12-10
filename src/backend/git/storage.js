const simpleGit = require('simple-git');
const path = require('path');
const fs = require('fs');

const REPOS_DIR = path.join(__dirname, '../../../repos');

function repoPath(name) {
  return path.join(REPOS_DIR, `${name}.git`);
}

async function createBareRepo(name) {
  const dir = repoPath(name);
  if (fs.existsSync(dir)) {
    throw new Error('Repository already exists');
  }
  fs.mkdirSync(dir, { recursive: true });
  await simpleGit(dir).init(true); // bare = true
  return dir;
}

function repoExists(name) {
  return fs.existsSync(repoPath(name));
}

module.exports = { createBareRepo, repoExists, repoPath, REPOS_DIR };