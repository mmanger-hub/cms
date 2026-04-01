const router = require('express').Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const db = require('../db');
const { verifyJWT } = require('../middleware/auth');

const storage = multer.diskStorage({
  destination: path.join(__dirname, '../uploads'),
  filename: (_req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  },
});

const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } });

router.use(verifyJWT);

router.get('/', (_req, res) => {
  res.json(db.all('SELECT * FROM media ORDER BY created_at DESC'));
});

router.post('/', upload.array('files', 20), (req, res) => {
  const inserted = req.files.map((f) => {
    const url = `/uploads/${f.filename}`;
    const info = db.run(
      'INSERT INTO media (filename, original_name, mimetype, size, url, uploaded_by) VALUES (?,?,?,?,?,?)',
      [f.filename, f.originalname, f.mimetype, f.size, url, req.user.id]
    );
    return db.get('SELECT * FROM media WHERE id = ?', Number(info.lastInsertRowid));
  });
  res.status(201).json(inserted);
});

router.delete('/:id', (req, res) => {
  const item = db.get('SELECT * FROM media WHERE id = ?', req.params.id);
  if (!item) return res.status(404).json({ error: 'Not found' });
  const filePath = path.join(__dirname, '../uploads', item.filename);
  if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  db.run('DELETE FROM media WHERE id = ?', req.params.id);
  res.json({ ok: true });
});

module.exports = router;
