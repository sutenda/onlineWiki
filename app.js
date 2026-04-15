const express = require('express');
const path = require('path');
const session = require('express-session');
const dotenv = require('dotenv');
const wikiRoutes = require('./routes/wiki');
const apiRoutes = require('./routes/api');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'default-secret',
    resave: false,
    saveUninitialized: false,
  })
);

// Make wiki title available to all templates
app.use((req, res, next) => {
  res.locals.siteTitle = process.env.WIKI_TITLE || 'onlineWiki';
  next();
});

// Routes
app.use('/', wikiRoutes);
app.use('/api', apiRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).render('404', { title: 'Page Not Found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render('error', {
    title: 'Server Error',
    message: err.message,
  });
});

app.listen(PORT, () => {
  console.log(`onlineWiki is running at http://localhost:${PORT}`);
});

module.exports = app;
