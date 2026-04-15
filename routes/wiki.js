const express = require('express');
const { marked } = require('marked');
const store = require('../lib/store');

const router = express.Router();

// Home page — list all wiki pages
router.get('/', (req, res) => {
  const pages = store.getAllPages();
  res.render('home', { title: 'Home', pages });
});

// Search
router.get('/search', (req, res) => {
  const query = req.query.q || '';
  const results = query ? store.searchPages(query) : [];
  res.render('search', { title: 'Search', query, results });
});

// New page form
router.get('/new', (req, res) => {
  res.render('editor', { title: 'New Page', page: null, mode: 'create' });
});

// Create page
router.post('/new', (req, res) => {
  const { title, content, tags } = req.body;
  const slug = store.sanitizeSlug(title);

  if (!title || !title.trim()) {
    return res.render('editor', {
      title: 'New Page',
      page: { title, content, tags: tags ? tags.split(',').map((t) => t.trim()) : [] },
      mode: 'create',
      error: 'Title is required.',
    });
  }

  if (store.getPage(slug)) {
    return res.render('editor', {
      title: 'New Page',
      page: { title, content, tags: tags ? tags.split(',').map((t) => t.trim()) : [] },
      mode: 'create',
      error: 'A page with this title already exists.',
    });
  }

  const tagList = tags ? tags.split(',').map((t) => t.trim()).filter(Boolean) : [];
  store.savePage(slug, { title: title.trim(), content, tags: tagList });
  res.redirect(`/wiki/${slug}`);
});

// View page
router.get('/wiki/:slug', (req, res) => {
  const page = store.getPage(req.params.slug);
  if (!page) {
    return res.status(404).render('404', { title: 'Page Not Found' });
  }
  const htmlContent = marked(page.content || '');
  res.render('page', { title: page.title, page, htmlContent });
});

// Edit page form
router.get('/wiki/:slug/edit', (req, res) => {
  const page = store.getPage(req.params.slug);
  if (!page) {
    return res.status(404).render('404', { title: 'Page Not Found' });
  }
  res.render('editor', { title: `Edit: ${page.title}`, page, mode: 'edit' });
});

// Update page
router.post('/wiki/:slug/edit', (req, res) => {
  const { title, content, tags } = req.body;
  const page = store.getPage(req.params.slug);

  if (!page) {
    return res.status(404).render('404', { title: 'Page Not Found' });
  }

  const tagList = tags ? tags.split(',').map((t) => t.trim()).filter(Boolean) : [];
  store.savePage(req.params.slug, {
    title: title ? title.trim() : page.title,
    content,
    tags: tagList,
  });
  res.redirect(`/wiki/${req.params.slug}`);
});

// Delete page
router.post('/wiki/:slug/delete', (req, res) => {
  store.deletePage(req.params.slug);
  res.redirect('/');
});

// Page history
router.get('/wiki/:slug/history', (req, res) => {
  const page = store.getPage(req.params.slug);
  if (!page) {
    return res.status(404).render('404', { title: 'Page Not Found' });
  }
  res.render('history', { title: `History: ${page.title}`, page });
});

module.exports = router;
