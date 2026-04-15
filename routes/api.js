const express = require('express');
const store = require('../lib/store');

const router = express.Router();

// GET /api/pages — list all pages
router.get('/pages', (req, res) => {
  const pages = store.getAllPages();
  res.json({ pages });
});

// GET /api/pages/:slug — get a single page
router.get('/pages/:slug', (req, res) => {
  const page = store.getPage(req.params.slug);
  if (!page) {
    return res.status(404).json({ error: 'Page not found' });
  }
  res.json({ page });
});

// POST /api/pages — create a new page
router.post('/pages', (req, res) => {
  const { title, content, tags } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Title is required' });
  }
  const slug = store.sanitizeSlug(title);
  if (store.getPage(slug)) {
    return res.status(409).json({ error: 'A page with this title already exists' });
  }
  const tagList = Array.isArray(tags) ? tags : [];
  const page = store.savePage(slug, { title: title.trim(), content: content || '', tags: tagList });
  res.status(201).json({ page });
});

// PUT /api/pages/:slug — update a page
router.put('/pages/:slug', (req, res) => {
  const existing = store.getPage(req.params.slug);
  if (!existing) {
    return res.status(404).json({ error: 'Page not found' });
  }
  const { title, content, tags } = req.body;
  const tagList = Array.isArray(tags) ? tags : existing.tags;
  const page = store.savePage(req.params.slug, {
    title: title ? title.trim() : existing.title,
    content: content !== undefined ? content : existing.content,
    tags: tagList,
  });
  res.json({ page });
});

// DELETE /api/pages/:slug — delete a page
router.delete('/pages/:slug', (req, res) => {
  const deleted = store.deletePage(req.params.slug);
  if (!deleted) {
    return res.status(404).json({ error: 'Page not found' });
  }
  res.json({ message: 'Page deleted' });
});

// GET /api/search?q=query — search pages
router.get('/search', (req, res) => {
  const query = req.query.q || '';
  const results = store.searchPages(query);
  res.json({ results });
});

module.exports = router;
