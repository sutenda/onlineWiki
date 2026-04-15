const fs = require('fs');
const path = require('path');

const WIKI_DIR = path.join(__dirname, '..', 'wiki-pages');

// Ensure the wiki-pages directory exists
if (!fs.existsSync(WIKI_DIR)) {
  fs.mkdirSync(WIKI_DIR, { recursive: true });
}

/**
 * Sanitize a slug for use as a filename.
 */
function sanitizeSlug(slug) {
  return slug
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Get the file path for a given page slug.
 */
function getPagePath(slug) {
  return path.join(WIKI_DIR, `${sanitizeSlug(slug)}.json`);
}

/**
 * Create or update a wiki page.
 */
function savePage(slug, data) {
  const sanitized = sanitizeSlug(slug);
  const filePath = getPagePath(sanitized);
  const existing = getPage(sanitized);

  const page = {
    slug: sanitized,
    title: data.title || sanitized,
    content: data.content || '',
    tags: data.tags || [],
    createdAt: existing ? existing.createdAt : new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    history: existing ? existing.history : [],
  };

  // Save previous version to history
  if (existing) {
    page.history.push({
      content: existing.content,
      title: existing.title,
      updatedAt: existing.updatedAt,
    });
  }

  fs.writeFileSync(filePath, JSON.stringify(page, null, 2), 'utf-8');
  return page;
}

/**
 * Get a wiki page by slug.
 */
function getPage(slug) {
  const filePath = getPagePath(sanitizeSlug(slug));
  if (!fs.existsSync(filePath)) {
    return null;
  }
  const raw = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(raw);
}

/**
 * Get all wiki pages (metadata only for listing).
 */
function getAllPages() {
  const files = fs.readdirSync(WIKI_DIR).filter((f) => f.endsWith('.json'));
  return files.map((f) => {
    const raw = fs.readFileSync(path.join(WIKI_DIR, f), 'utf-8');
    const page = JSON.parse(raw);
    return {
      slug: page.slug,
      title: page.title,
      tags: page.tags,
      updatedAt: page.updatedAt,
      createdAt: page.createdAt,
    };
  });
}

/**
 * Delete a wiki page by slug.
 */
function deletePage(slug) {
  const filePath = getPagePath(sanitizeSlug(slug));
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
    return true;
  }
  return false;
}

/**
 * Search wiki pages by query string (searches title and content).
 */
function searchPages(query) {
  const allPages = getAllPages();
  const q = query.toLowerCase();
  const files = fs.readdirSync(WIKI_DIR).filter((f) => f.endsWith('.json'));

  return files
    .map((f) => {
      const raw = fs.readFileSync(path.join(WIKI_DIR, f), 'utf-8');
      return JSON.parse(raw);
    })
    .filter(
      (page) =>
        page.title.toLowerCase().includes(q) ||
        page.content.toLowerCase().includes(q) ||
        page.tags.some((t) => t.toLowerCase().includes(q))
    )
    .map((page) => ({
      slug: page.slug,
      title: page.title,
      tags: page.tags,
      updatedAt: page.updatedAt,
    }));
}

module.exports = {
  savePage,
  getPage,
  getAllPages,
  deletePage,
  searchPages,
  sanitizeSlug,
};
