const router = require('express').Router();
const db = require('../db');
const { verifyJWT } = require('../middleware/auth');

router.use(verifyJWT);

router.get('/', (req, res) => {
  const { status } = req.query;
  if (status) {
    return res.json(db.all(
      'SELECT p.*, u.username as author_name FROM posts p JOIN users u ON u.id = p.author_id WHERE p.status = ? ORDER BY p.updated_at DESC',
      status
    ));
  }
  res.json(db.all(
    'SELECT p.*, u.username as author_name FROM posts p JOIN users u ON u.id = p.author_id ORDER BY p.updated_at DESC'
  ));
});

router.get('/:id', (req, res) => {
  const post = db.get(
    'SELECT p.*, u.username as author_name FROM posts p JOIN users u ON u.id = p.author_id WHERE p.id = ?',
    req.params.id
  );
  if (!post) return res.status(404).json({ error: 'Post not found' });
  res.json(post);
});

router.post('/', (req, res) => {
  const { title, slug, body, status } = req.body;
  if (!title || !slug) return res.status(400).json({ error: 'Title and slug required' });
  try {
    const info = db.run(
      'INSERT INTO posts (title, slug, body, status, author_id) VALUES (?, ?, ?, ?, ?)',
      [title, slug, body || '', status || 'draft', req.user.id]
    );
    const post = db.get('SELECT * FROM posts WHERE id = ?', Number(info.lastInsertRowid));
    res.status(201).json(post);
  } catch (err) {
    if (err.message && err.message.includes('UNIQUE')) {
      return res.status(409).json({ error: 'Slug already exists' });
    }
    throw err;
  }
});

router.put('/:id', (req, res) => {
  const { title, slug, body, status } = req.body;
  const existing = db.get('SELECT id FROM posts WHERE id = ?', req.params.id);
  if (!existing) return res.status(404).json({ error: 'Post not found' });
  try {
    db.run(
      "UPDATE posts SET title=?, slug=?, body=?, status=?, updated_at=datetime('now') WHERE id=?",
      [title, slug, body, status, req.params.id]
    );
    res.json(db.get('SELECT * FROM posts WHERE id = ?', req.params.id));
  } catch (err) {
    if (err.message && err.message.includes('UNIQUE')) {
      return res.status(409).json({ error: 'Slug already exists' });
    }
    throw err;
  }
});

router.patch('/:id/publish', (req, res) => {
  db.run("UPDATE posts SET status='published', updated_at=datetime('now') WHERE id=?", req.params.id);
  res.json(db.get('SELECT * FROM posts WHERE id = ?', req.params.id));
});

router.patch('/:id/unpublish', (req, res) => {
  db.run("UPDATE posts SET status='draft', updated_at=datetime('now') WHERE id=?", req.params.id);
  res.json(db.get('SELECT * FROM posts WHERE id = ?', req.params.id));
});

router.delete('/:id', (req, res) => {
  const info = db.run('DELETE FROM posts WHERE id = ?', req.params.id);
  if (info.changes === 0) return res.status(404).json({ error: 'Post not found' });
  res.json({ ok: true });
});

module.exports = router;
