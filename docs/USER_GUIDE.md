# onlineWiki — User Guide

A comprehensive guide to installing, configuring, and using **onlineWiki**, a simple file-based wiki engine built with Node.js, Express, and Markdown.

---

## Table of Contents

1. [Overview](#overview)
2. [Prerequisites](#prerequisites)
3. [Installation](#installation)
4. [Configuration](#configuration)
5. [Running the Application](#running-the-application)
6. [Using the Wiki](#using-the-wiki)
   - [Home Page](#home-page)
   - [Creating a Page](#creating-a-page)
   - [Viewing a Page](#viewing-a-page)
   - [Editing a Page](#editing-a-page)
   - [Deleting a Page](#deleting-a-page)
   - [Searching](#searching)
   - [Page History](#page-history)
   - [Tags](#tags)
7. [Markdown Reference](#markdown-reference)
8. [REST API](#rest-api)
   - [List All Pages](#list-all-pages)
   - [Get a Page](#get-a-page)
   - [Create a Page](#create-a-page-api)
   - [Update a Page](#update-a-page)
   - [Delete a Page](#delete-a-page-api)
   - [Search Pages](#search-pages)
9. [Project Structure](#project-structure)
10. [Customization](#customization)
11. [Troubleshooting](#troubleshooting)

---

## Overview

**onlineWiki** is a lightweight, self-hosted wiki application that stores all pages as JSON files on disk. There is no external database to set up — just install the dependencies, start the server, and begin writing.

### Key Features

- **Markdown editor** with a formatting toolbar
- **Full-text search** across page titles, content, and tags
- **Tag-based organization** for categorizing pages
- **Version history** that tracks every edit
- **REST API** for programmatic access
- **Responsive design** that works on desktop and mobile

---

## Prerequisites

Before you begin, make sure the following software is installed on your machine:

| Software | Minimum Version | Check Command |
|----------|----------------|---------------|
| [Node.js](https://nodejs.org/) | 18.x or later | `node -v` |
| [npm](https://www.npmjs.com/) | 9.x or later | `npm -v` |
| [Git](https://git-scm.com/) | 2.x or later | `git --version` |

---

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/sutenda/onlineWiki.git
cd onlineWiki
```

### 2. Install Dependencies

```bash
npm install
```

This installs all required packages listed in `package.json`:

| Package | Purpose |
|---------|---------|
| `express` | Web framework |
| `ejs` | Template engine |
| `marked` | Markdown-to-HTML conversion |
| `express-session` | Session management |
| `dotenv` | Environment variable loading |
| `slugify` | URL-friendly slug generation |

### 3. Create the Environment File

Copy the example environment file and adjust values as needed:

```bash
cp .env.example .env
```

---

## Configuration

All configuration is done through the `.env` file in the project root. The following variables are available:

```dotenv
# Port the server listens on (default: 3000)
PORT=3000

# Secret key for session management — change this in production!
SESSION_SECRET=your-secret-key-here

# The title displayed in the navbar and footer
WIKI_TITLE=onlineWiki
```

### Configuration Details

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3000` | The HTTP port the server binds to. |
| `SESSION_SECRET` | `your-secret-key-here` | A random string used to sign session cookies. **Always change this in production.** |
| `WIKI_TITLE` | `onlineWiki` | The site name shown in the navigation bar and footer. |

> **Tip:** Generate a strong session secret with:
> ```bash
> node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
> ```

---

## Running the Application

### Start the Server

```bash
npm start
```

You should see output like:

```
onlineWiki is running at http://localhost:3000
```

Open your browser and navigate to **http://localhost:3000** to access the wiki.

### Running in the Background (Production)

For production use, consider using a process manager like [PM2](https://pm2.keymetrics.io/):

```bash
# Install PM2 globally
npm install -g pm2

# Start the wiki
pm2 start app.js --name onlinewiki

# View logs
pm2 logs onlinewiki

# Restart / stop
pm2 restart onlinewiki
pm2 stop onlinewiki
```

---

## Using the Wiki

### Home Page

The home page lists all wiki pages sorted by the most recently updated. Each card shows the page title, last-updated date, and any tags.

![Home Page](images/home-page.png)

From here you can:

- Click a page title to view it
- Click **+ New Page** to create a new page
- Use the **Search** bar in the navigation to find content

---

### Creating a Page

Click **New Page** in the navigation bar or the **+ New Page** button on the home page.

![New Page Editor](images/new-page.png)

Fill in the following fields:

| Field | Required | Description |
|-------|----------|-------------|
| **Title** | Yes | The page title, which also generates the URL slug. |
| **Content** | No | The page body written in Markdown. Use the toolbar buttons for quick formatting. |
| **Tags** | No | Comma-separated labels for organizing pages (e.g., `tutorial, guide, api`). |

Click **Create Page** to save. You will be redirected to the new page.

#### Code Example — Creating a Page via the Web UI

1. Navigate to `http://localhost:3000/new`
2. Enter a title such as `API Reference`
3. Write Markdown content:

```markdown
# API Reference

This document describes the REST API endpoints.

## Authentication

No authentication is required for local usage.

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | /api/pages | List all pages |
| POST | /api/pages | Create a page |
```

4. Add tags: `api, reference`
5. Click **Create Page**

---

### Viewing a Page

Click any page title to open it. The Markdown content is rendered as formatted HTML.

![View Page](images/view-page.png)

The page view includes:

- **Edit** — open the page in the editor
- **History** — view previous versions of the page
- **Delete** — permanently remove the page (with confirmation)
- **Metadata** — creation date, last-updated date, and tags

---

### Editing a Page

Click the **Edit** button on any page to modify its content.

![Edit Page](images/edit-page.png)

The editor provides:

- A **Markdown toolbar** with buttons for Bold, Italic, Heading, Link, Code, and List
- A **full-size text area** for editing content
- A **Tags** field to add or modify tags

Click **Save Changes** to save the edit. The previous version is automatically stored in the page history.

---

### Deleting a Page

Click the **Delete** button on any page view. A confirmation dialog appears to prevent accidental deletion. Once confirmed, the page and all its history are permanently removed.

---

### Searching

Use the search bar in the navigation or visit `/search` directly.

![Search Results](images/search-results.png)

Search matches across:

- Page **titles**
- Page **content**
- Page **tags**

Results are displayed as cards linking to the matching pages.

---

### Page History

Every time you edit a page, the previous version is saved automatically. Click the **History** button on any page to view the revision timeline.

![Page History](images/history-page.png)

Each history entry shows:

- **Version number** (chronological)
- **Timestamp** of the edit
- **Previous title** at the time of the edit
- **Expandable content** showing the old Markdown source

---

### Tags

Tags let you categorize and filter pages. Add them as comma-separated values when creating or editing a page.

Tags are displayed as blue badges on page cards and in the page view. While there is no dedicated tag-browsing page, you can search for a tag name to find all pages that use it.

---

## Markdown Reference

onlineWiki uses [marked](https://marked.js.org/) to render Markdown. Here is a quick reference of supported syntax:

### Text Formatting

```markdown
**Bold text**
*Italic text*
~~Strikethrough~~
`Inline code`
```

### Headings

```markdown
# Heading 1
## Heading 2
### Heading 3
#### Heading 4
```

### Lists

```markdown
- Unordered item 1
- Unordered item 2
  - Nested item

1. Ordered item 1
2. Ordered item 2
```

### Links & Images

```markdown
[Link text](https://example.com)
![Alt text](https://example.com/image.png)
```

### Code Blocks

````markdown
```javascript
function greet(name) {
  return `Hello, ${name}!`;
}
```
````

### Blockquotes

```markdown
> This is a blockquote.
> It can span multiple lines.
```

### Tables

```markdown
| Column 1 | Column 2 | Column 3 |
|----------|----------|----------|
| Cell 1   | Cell 2   | Cell 3   |
```

### Horizontal Rule

```markdown
---
```

---

## REST API

onlineWiki includes a REST API at `/api` for programmatic access. All request and response bodies use JSON.

### List All Pages

```
GET /api/pages
```

**Response:**

```json
{
  "pages": [
    {
      "slug": "getting-started",
      "title": "Getting Started",
      "tags": ["guide", "introduction"],
      "updatedAt": "2025-01-01T00:00:00.000Z",
      "createdAt": "2025-01-01T00:00:00.000Z"
    }
  ]
}
```

**Code Example (curl):**

```bash
curl http://localhost:3000/api/pages
```

**Code Example (JavaScript — fetch):**

```javascript
const response = await fetch('http://localhost:3000/api/pages');
const data = await response.json();
console.log(data.pages);
```

---

### Get a Page

```
GET /api/pages/:slug
```

**Response:**

```json
{
  "page": {
    "slug": "getting-started",
    "title": "Getting Started",
    "content": "# Getting Started with onlineWiki\n...",
    "tags": ["guide", "introduction"],
    "createdAt": "2025-01-01T00:00:00.000Z",
    "updatedAt": "2025-01-01T00:00:00.000Z",
    "history": []
  }
}
```

**Code Example (curl):**

```bash
curl http://localhost:3000/api/pages/getting-started
```

---

### Create a Page {#create-a-page-api}

```
POST /api/pages
Content-Type: application/json
```

**Request Body:**

```json
{
  "title": "My New Page",
  "content": "# Hello\n\nThis is a new wiki page.",
  "tags": ["example", "test"]
}
```

**Response (201 Created):**

```json
{
  "page": {
    "slug": "my-new-page",
    "title": "My New Page",
    "content": "# Hello\n\nThis is a new wiki page.",
    "tags": ["example", "test"],
    "createdAt": "2025-04-15T10:30:00.000Z",
    "updatedAt": "2025-04-15T10:30:00.000Z",
    "history": []
  }
}
```

**Code Example (curl):**

```bash
curl -X POST http://localhost:3000/api/pages \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My New Page",
    "content": "# Hello\n\nThis is a new wiki page.",
    "tags": ["example", "test"]
  }'
```

**Code Example (JavaScript — fetch):**

```javascript
const response = await fetch('http://localhost:3000/api/pages', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    title: 'My New Page',
    content: '# Hello\n\nThis is a new wiki page.',
    tags: ['example', 'test'],
  }),
});
const data = await response.json();
console.log(data.page);
```

---

### Update a Page

```
PUT /api/pages/:slug
Content-Type: application/json
```

**Request Body (all fields optional):**

```json
{
  "title": "Updated Title",
  "content": "# Updated Content\n\nNew body text.",
  "tags": ["updated"]
}
```

**Code Example (curl):**

```bash
curl -X PUT http://localhost:3000/api/pages/my-new-page \
  -H "Content-Type: application/json" \
  -d '{
    "content": "# Updated Content\n\nThe page has been updated."
  }'
```

---

### Delete a Page {#delete-a-page-api}

```
DELETE /api/pages/:slug
```

**Response:**

```json
{
  "message": "Page deleted"
}
```

**Code Example (curl):**

```bash
curl -X DELETE http://localhost:3000/api/pages/my-new-page
```

---

### Search Pages

```
GET /api/search?q=query
```

**Response:**

```json
{
  "results": [
    {
      "slug": "getting-started",
      "title": "Getting Started",
      "tags": ["guide", "introduction"],
      "updatedAt": "2025-01-01T00:00:00.000Z"
    }
  ]
}
```

**Code Example (curl):**

```bash
curl "http://localhost:3000/api/search?q=markdown"
```

**Code Example (Python — requests):**

```python
import requests

response = requests.get("http://localhost:3000/api/search", params={"q": "markdown"})
results = response.json()["results"]
for page in results:
    print(f"{page['title']} ({page['slug']})")
```

---

## Project Structure

```
onlineWiki/
├── app.js                  # Application entry point
├── package.json            # Dependencies and scripts
├── .env.example            # Example environment configuration
├── .gitignore              # Git ignore rules
├── lib/
│   └── store.js            # File-based data storage layer
├── routes/
│   ├── wiki.js             # Web UI routes (pages, editor, search)
│   └── api.js              # REST API routes
├── views/
│   ├── partials/
│   │   ├── header.ejs      # Shared page header and navbar
│   │   └── footer.ejs      # Shared page footer
│   ├── home.ejs            # Home page — list of all pages
│   ├── page.ejs            # Single page view (rendered Markdown)
│   ├── editor.ejs          # Create / edit page form
│   ├── search.ejs          # Search results page
│   ├── history.ejs         # Page version history
│   ├── 404.ejs             # Not-found error page
│   └── error.ejs           # Generic error page
├── public/
│   ├── css/
│   │   └── style.css       # Application styles
│   └── js/
│       └── main.js         # Client-side JavaScript (editor toolbar)
├── wiki-pages/             # Stored wiki pages (JSON files)
│   ├── getting-started.json
│   └── markdown-syntax.json
└── docs/
    ├── USER_GUIDE.md        # This guide
    └── images/              # Screenshots used in the guide
```

---

## Customization

### Changing the Site Title

Edit the `WIKI_TITLE` value in your `.env` file:

```dotenv
WIKI_TITLE=My Knowledge Base
```

Restart the server for the change to take effect.

### Styling

All styles are in `public/css/style.css`. The application uses a clean, modern design with CSS custom properties. Key sections:

- **Navbar** — `.navbar`, `.nav-brand`, `.nav-links`
- **Page cards** — `.page-card`, `.page-meta`, `.tag`
- **Wiki content** — `.wiki-content` (styles for rendered Markdown)
- **Editor** — `.editor-form`, `.editor-toolbar`

### Adding Custom Templates

Views are stored in the `views/` directory as `.ejs` files. You can modify existing templates or add new ones. The shared header and footer are in `views/partials/`.

### Extending the API

Add new routes in `routes/api.js`. The data layer (`lib/store.js`) provides these functions:

```javascript
const store = require('./lib/store');

// Available functions:
store.savePage(slug, { title, content, tags })  // Create or update
store.getPage(slug)                              // Get by slug
store.getAllPages()                               // List all (metadata only)
store.deletePage(slug)                           // Delete by slug
store.searchPages(query)                         // Full-text search
store.sanitizeSlug(text)                         // Generate URL-safe slug
```

---

## Troubleshooting

### Port Already in Use

If you see `EADDRINUSE`, another process is using the port. Either stop that process or change the port in `.env`:

```dotenv
PORT=3001
```

### Pages Not Showing Up

Make sure the `wiki-pages/` directory exists and contains valid `.json` files. Each file must have the structure:

```json
{
  "slug": "page-slug",
  "title": "Page Title",
  "content": "Markdown content here",
  "tags": [],
  "createdAt": "2025-01-01T00:00:00.000Z",
  "updatedAt": "2025-01-01T00:00:00.000Z",
  "history": []
}
```

### Markdown Not Rendering

Ensure the `marked` package is installed:

```bash
npm install marked
```

### Environment Variables Not Loading

Make sure you have a `.env` file in the project root (not inside a subdirectory). The file is loaded by `dotenv` at startup.

---

**Happy writing!** If you have questions or find a bug, please open an issue on the [GitHub repository](https://github.com/sutenda/onlineWiki).
