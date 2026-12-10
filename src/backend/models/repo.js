const db = require('../db');

function createRepoRecord(name, ownerId, isPrivate = 0) {
  const stmt = db.prepare('INSERT INTO repos (name, owner_id, is_private) VALUES (?, ?, ?)');
  const info = stmt.run(name, ownerId, isPrivate ? 1 : 0);
  return { id: info.lastInsertRowid, name, owner_id: ownerId };
}

function findRepo(name) {
  return db.prepare('SELECT * FROM repos WHERE name = ?').get(name);
}

function listReposByOwner(ownerId) {
  return db.prepare('SELECT * FROM repos WHERE owner_id = ?').all(ownerId);
}

module.exports = { createRepoRecord, findRepo, listReposByOwner };