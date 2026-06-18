#!/usr/bin/env node
const express = require('express');
const { nanoid } = require('nanoid');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;
const BASE_URL = process.env.BASE_URL || `http://localhost:${PORT}`;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    service: 'url-shortener',
    endpoints: {
      shorten: 'POST /shorten  { "url": "https://..." }',
      redirect: 'GET /:slug',
      stats: 'GET /:slug/stats',
      list: 'GET /admin/urls',
      delete: 'DELETE /admin/:slug',
    },
  });
});

app.post('/shorten', (req, res) => {
  const { url } = req.body;
  if (!url || !url.startsWith('http')) {
    return res.status(400).json({ error: 'valid URL required (http/https)' });
  }

  const existing = db.findByOriginal(url);
  if (existing) {
    return res.json({ slug: existing.id, short_url: `${BASE_URL}/${existing.id}` });
  }

  const slug = nanoid(8);
  db.insert(slug, url);
  res.status(201).json({ slug, short_url: `${BASE_URL}/${slug}` });
});

app.get('/:slug', (req, res) => {
  const entry = db.findBySlug(req.params.slug);
  if (!entry) {
    return res.status(404).json({ error: 'not found' });
  }
  db.incrementClicks(req.params.slug);
  res.redirect(301, entry.original);
});

app.get('/:slug/stats', (req, res) => {
  const entry = db.findBySlug(req.params.slug);
  if (!entry) {
    return res.status(404).json({ error: 'not found' });
  }
  res.json(entry);
});

app.get('/admin/urls', (_req, res) => {
  res.json({ urls: db.listAll() });
});

app.delete('/admin/:slug', (req, res) => {
  const result = db.remove(req.params.slug);
  if (result.changes === 0) {
    return res.status(404).json({ error: 'not found' });
  }
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`url-shortener running on ${BASE_URL}`);
});
