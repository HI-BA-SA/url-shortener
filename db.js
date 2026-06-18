#!/usr/bin/env node
const Database = require('better-sqlite3');
const path = require('path');

const DB_PATH = process.env.DB_PATH || path.join(__dirname, 'urls.db');
const db = new Database(DB_PATH);

db.exec(`
  CREATE TABLE IF NOT EXISTS urls (
    id TEXT PRIMARY KEY,
    original TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now')),
    clicks INTEGER DEFAULT 0
  )
`);

function findBySlug(slug) {
  return db.prepare('SELECT * FROM urls WHERE id = ?').get(slug);
}

function findByOriginal(url) {
  return db.prepare('SELECT * FROM urls WHERE original = ?').get(url);
}

function insert(slug, original) {
  db.prepare('INSERT INTO urls (id, original) VALUES (?, ?)').run(slug, original);
}

function incrementClicks(slug) {
  db.prepare('UPDATE urls SET clicks = clicks + 1 WHERE id = ?').run(slug);
}

function listAll() {
  return db.prepare('SELECT * FROM urls ORDER BY created_at DESC').all();
}

function remove(slug) {
  return db.prepare('DELETE FROM urls WHERE id = ?').run(slug);
}

module.exports = { findBySlug, findByOriginal, insert, incrementClicks, listAll, remove };
