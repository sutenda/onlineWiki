# onlineWiki

A simple, file-based wiki engine built with **Node.js**, **Express**, and **Markdown**.

![Home Page](docs/images/home-page.png)

## Features

- **Markdown editor** with formatting toolbar
- **Full-text search** across titles, content, and tags
- **Tag-based organization**
- **Version history** for every page
- **REST API** for programmatic access
- **No database required** — pages are stored as JSON files on disk

## Quick Start

```bash
# Clone the repository
git clone https://github.com/sutenda/onlineWiki.git
cd onlineWiki

# Install dependencies
npm install

# Copy environment config
cp .env.example .env

# Start the server
npm start
```

Open **http://localhost:3000** in your browser.

## Documentation

See the full **[User Guide](docs/USER_GUIDE.md)** for detailed instructions on installation, configuration, usage, the REST API, and customization.

## Tech Stack

| Component | Technology |
|-----------|-----------|
| Runtime | Node.js |
| Framework | Express |
| Templates | EJS |
| Markdown | marked |
| Storage | File-based (JSON) |

## License

ISC
