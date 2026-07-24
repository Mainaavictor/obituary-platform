const express = require('express');
const router = express.Router();
const db = require('../config/db');

// GET /sitemap.xml — dynamically generated so every published obituary is
// discoverable by search engines (Task 6).
router.get('/sitemap.xml', async (req, res) => {
  try {
    const baseUrl = process.env.BASE_URL || `${req.protocol}://${req.get('host')}`;
    const [rows] = await db.query(
      'SELECT slug, submission_date FROM obituaries ORDER BY submission_date DESC'
    );

    const staticUrls = [
      { loc: `${baseUrl}/obituaries`, priority: '1.0' },
      { loc: `${baseUrl}/obituary_form.html`, priority: '0.5' }
    ];

    const dynamicUrls = rows.map((o) => ({
      loc: `${baseUrl}/obituaries/${o.slug}`,
      lastmod: new Date(o.submission_date).toISOString().split('T')[0],
      priority: '0.8'
    }));

    const urls = [...staticUrls, ...dynamicUrls];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>
    <loc>${u.loc}</loc>${u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : ''}
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

    res.set('Content-Type', 'application/xml');
    res.send(xml);
  } catch (err) {
    console.error('sitemap error:', err);
    res.status(500).send('Could not generate sitemap.');
  }
});

module.exports = router;
