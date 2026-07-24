const express = require('express');
const router = express.Router();
const db = require('../config/db');

const PAGE_SIZE = 10;

// GET /obituaries — paginated list. Also doubles as the site's SEO-friendly
// landing page (Task 6: meta tags, structured data, Open Graph).
router.get('/obituaries', async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const offset = (page - 1) * PAGE_SIZE;

    const [rows] = await db.query(
      `SELECT id, name, date_of_birth, date_of_death, author, submission_date, slug
       FROM obituaries
       ORDER BY submission_date DESC
       LIMIT ? OFFSET ?`,
      [PAGE_SIZE, offset]
    );

    const [[{ total }]] = await db.query('SELECT COUNT(*) AS total FROM obituaries');
    const totalPages = Math.max(Math.ceil(total / PAGE_SIZE), 1);

    res.render('obituaries', {
      obituaries: rows,
      page,
      totalPages,
      baseUrl: process.env.BASE_URL || `${req.protocol}://${req.get('host')}`
    });
  } catch (err) {
    console.error('view_obituaries (list) error:', err);
    if (err.code === 'ECONNREFUSED' || err.code === 'PROTOCOL_CONNECTION_LOST') {
      return res.status(503).render('error', {
        title: 'Service Unavailable',
        message: 'We could not connect to the database. Please try again shortly.'
      });
    }
    res.status(500).render('error', {
      title: 'Something Went Wrong',
      message: 'An unexpected error occurred while loading obituaries.'
    });
  }
});

// GET /obituaries/:slug — single obituary detail page, with per-page SEO
// meta tags and Open Graph data driven by that obituary's own content.
router.get('/obituaries/:slug', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM obituaries WHERE slug = ? LIMIT 1',
      [req.params.slug]
    );

    if (rows.length === 0) {
      return res.status(404).render('error', {
        title: 'Obituary Not Found',
        message: 'We could not find an obituary at this address.'
      });
    }

    res.render('obituary', {
      obituary: rows[0],
      baseUrl: process.env.BASE_URL || `${req.protocol}://${req.get('host')}`
    });
  } catch (err) {
    console.error('view_obituaries (detail) error:', err);
    res.status(500).render('error', {
      title: 'Something Went Wrong',
      message: 'An unexpected error occurred while loading this obituary.'
    });
  }
});

module.exports = router;
