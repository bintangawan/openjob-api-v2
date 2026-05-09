const express = require('express');
const authenticateToken = require('../middlewares/auth');
const documentController = require('../controllers/document.controller');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const UPLOAD_DIR = path.resolve(__dirname, '../../uploads');
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const normalizeLower = (value) => (value ? String(value).toLowerCase() : '');

const storage = multer.diskStorage({
  destination: UPLOAD_DIR,
  filename: (req, file, cb) => {
    const originalName = path.basename(file.originalname || 'document.pdf');
    const safeName = originalName.replace(/[^A-Za-z0-9._-]/g, '_');
    cb(null, `${Date.now()}-${safeName}`);
  }
});

const fileFilter = (req, file, cb) => {
  const mimetype = normalizeLower(file.mimetype);
  const originalName = normalizeLower(file.originalname);
  const isPdf = mimetype === 'application/pdf' || mimetype === 'application/x-pdf' || originalName.endsWith('.pdf');

  if (isPdf) {
    return cb(null, true);
  }

  const err = new Error('File is required. Only PDF files are allowed');
  err.code = 'INVALID_FILE_TYPE';
  return cb(err, false);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024, files: 1 }, // 5MB
});

const router = express.Router();

// Upload middleware that handles multer errors
const uploadMiddleware = (req, res, next) => {
  upload.any()(req, res, (err) => {
    if (err) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({ status: 'failed', message: 'File size exceeds 5MB limit' });
      }
      if (err.code === 'LIMIT_FILE_COUNT') {
        return res.status(400).json({ status: 'failed', message: 'Only one file is allowed' });
      }
      if (err.code === 'INVALID_FILE_TYPE') {
        return res.status(400).json({ status: 'failed', message: err.message });
      }
      return res.status(400).json({ status: 'failed', message: err.message });
    }

    if (Array.isArray(req.files) && req.files.length > 0) {
      req.file = req.files[0];
    }
    next();
  });
};

router.post('/documents', authenticateToken, uploadMiddleware, documentController.createDocument);
router.get('/documents', documentController.getDocuments);
router.get('/documents/:id', documentController.getDocumentById);
router.delete('/documents/:id', authenticateToken, documentController.deleteDocument);
router.delete('/documents', authenticateToken, (req, res) => res.status(404).json({ status: 'failed', message: 'Resource tidak ditemukan' }));


module.exports = router;
