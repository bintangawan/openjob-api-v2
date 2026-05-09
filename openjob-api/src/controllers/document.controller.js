const documentService = require('../services/document.service');
const path = require('path');
const fs = require('fs');

const UPLOAD_DIR = path.resolve(__dirname, '../../uploads');

class DocumentController {
  async createDocument(req, res, next) {
    try {
      if (!req.file) {
        return res.status(400).json({ status: 'failed', message: 'File is required' });
      }

      const result = await documentService.createDocument(req.user.id, {
        filename: req.file.filename,
        originalName: req.file.originalname,
        size: req.file.size,
      });

      res.status(201).json({
        status: 'success',
        data: {
          documentId: result.id,
          filename: result.filename,
          originalName: result.original_name,
          size: result.size,
        }
      });
    } catch (err) { next(err); }
  }

  async getDocuments(req, res, next) {
    try {
      const documents = await documentService.getDocuments();
      res.json({ status: 'success', data: { documents } });
    } catch (err) { next(err); }
  }

  async getDocumentById(req, res, next) {
    try {
      const document = await documentService.getDocumentById(req.params.id);

      // Serve the actual PDF file
      const filePath = path.join(UPLOAD_DIR, document.filename);

      if (!fs.existsSync(filePath)) {
        return res.status(404).json({ status: 'failed', message: 'File not found on server' });
      }

      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `inline; filename="${document.original_name}"`);
      const stream = fs.createReadStream(filePath);
      stream.pipe(res);
    } catch (err) { next(err); }
  }

  async deleteDocument(req, res, next) {
    try {
      const document = await documentService.getDocumentById(req.params.id);

      // Delete the file from disk
      const filePath = path.join(UPLOAD_DIR, document.filename);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }

      await documentService.deleteDocument(req.params.id);
      res.json({ status: 'success', message: 'Document dihapus' });
    } catch (err) { next(err); }
  }
}
module.exports = new DocumentController();
