require('dotenv').config();
const express = require('express');
const path = require('path');

const submitObituaryRoutes = require('./routes/submit_obituary');
const viewObituariesRoutes = require('./routes/view_obituaries');
const sitemapRoutes = require('./routes/sitemap');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine (used for the SEO-driven obituary list/detail pages)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Body parsing for form submissions
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Static files: obituary_form.html, CSS, JS all live under /public
app.use(express.static(path.join(__dirname, 'public')));

// robots.txt — points crawlers at the sitemap (Task 6)
app.get('/robots.txt', (req, res) => {
  const baseUrl = process.env.BASE_URL || `${req.protocol}://${req.get('host')}`;
  res.type('text/plain').send(`User-agent: *\nAllow: /\nSitemap: ${baseUrl}/sitemap.xml`);
});

// Route modules (Tasks 4, 5, 6)
app.use('/', submitObituaryRoutes);
app.use('/', viewObituariesRoutes);
app.use('/', sitemapRoutes);

// Redirect the home page to the obituaries listing
app.get('/', (req, res) => res.redirect('/obituaries'));

// 404 handler
app.use((req, res) => {
  res.status(404).render('error', {
    title: 'Page Not Found',
    message: 'The page you are looking for does not exist.'
  });
});

// Centralized error handler (Task 7: graceful error handling)
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).render('error', {
    title: 'Server Error',
    message: 'Something went wrong on our end. Please try again shortly.'
  });
});

app.listen(PORT, () => {
  console.log(`Obituary platform running at http://localhost:${PORT}`);
});
