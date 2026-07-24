const express = require('express');
const router = express.Router();
const slugify = require('slugify');
const db = require('../config/db');

// Server-side re-validation. Never trust the client alone (Task 3's JS
// validation is a UX nicety, not a security boundary).
function validatePayload(body) {
  const errors = [];
  const { name, date_of_birth, date_of_death, content, author } = body;

  if (!name || !name.trim()) errors.push('Name is required.');
  if (name && name.length > 100) errors.push('Name must be under 100 characters.');

  if (!date_of_birth) errors.push('Date of birth is required.');
  if (!date_of_death) errors.push('Date of death is required.');

  if (date_of_birth && date_of_death) {
    const dob = new Date(date_of_birth);
    const dod = new Date(date_of_death);
    if (dod < dob) errors.push('Date of death must be after date of birth.');
    if (dob > new Date() || dod > new Date()) {
      errors.push('Dates cannot be in the future.');
    }
  }

  if (!content || content.trim().length < 20) {
    errors.push('Content must be at least 20 characters.');
  }

  if (!author || !author.trim()) errors.push('Author is required.');
  if (author && author.length > 100) errors.push('Author must be under 100 characters.');

  return errors;
}

// Generates a unique slug by appending -2, -3, etc. if the base slug
// (e.g. from the person's name) is already taken.
async function generateUniqueSlug(name) {
  const base = slugify(name, { lower: true, strict: true }) || 'obituary';
  let candidate = base;
  let suffix = 1;

  // Loop guards against name collisions instead of relying on a random
  // string, which keeps URLs human-readable for SEO (Task 6).
  while (true) {
    const [rows] = await db.query('SELECT id FROM obituaries WHERE slug = ? LIMIT 1', [candidate]);
    if (rows.length === 0) return candidate;
    suffix += 1;
    candidate = `${base}-${suffix}`;
  }
}

router.post('/submit_obituary', async (req, res) => {
  try {
    const errors = validatePayload(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, message: errors.join(' ') });
    }

    const { name, date_of_birth, date_of_death, content, author } = req.body;
    const slug = await generateUniqueSlug(name);

    await db.query(
      `INSERT INTO obituaries (name, date_of_birth, date_of_death, content, author, slug)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [name.trim(), date_of_birth, date_of_death, content.trim(), author.trim(), slug]
    );

    return res.status(201).json({
      success: true,
      message: `Obituary for ${name.trim()} was submitted successfully.`,
      slug
    });
  } catch (err) {
    console.error('submit_obituary error:', err);

    // Distinguish DB-connection failures from other errors so ops can tell
    // "the DB is down" apart from "bad insert" at a glance in the logs.
    if (err.code === 'ECONNREFUSED' || err.code === 'PROTOCOL_CONNECTION_LOST') {
      return res.status(503).json({
        success: false,
        message: 'Could not connect to the database. Please try again shortly.'
      });
    }

    return res.status(500).json({
      success: false,
      message: 'An unexpected error occurred while saving the obituary.'
    });
  }
});

router.validatePayload = validatePayload;
module.exports = router;
