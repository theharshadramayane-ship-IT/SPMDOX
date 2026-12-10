const simpleGit = require('simple-git');
const { repoPath, repoExists } = require('./storage');

async function listBranches(name) {
  if (!repoExists(name)) throw new Error('Repo not found');
  const git = simpleGit(repoPath(name));
  const branches = await git.branchLocal();
  return branches.all;
}

async function listCommits(name, branch = 'main') {
  if (!repoExists(name)) throw new Error('Repo not found');
  const git = simpleGit(repoPath(name));
  const log = await git.log([branch]);
  return log.all;
}

async function listFiles(name, branch = 'main') {
  if (!repoExists(name)) throw new Error('Repo not found');
  const git = simpleGit(repoPath(name));
  const files = await git.raw(['ls-tree', '-r', '--name-only', branch]);
  return files.split('\n').filter(Boolean);
}

module.exports = { listBranches, listCommits, listFiles };