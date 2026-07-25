import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import Certificate from '../models/Certificate.js';
import authenticate from '../middleware/authenticate.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsPath = path.join(__dirname, '../uploads/certificates');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsPath),
  filename: (req, file, cb) => {
    const name = file.originalname.toLowerCase().replace(/[^a-z0-9.]/g, '-');
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}-${name}`;
    cb(null, unique);
  },
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowedImage = ['image/jpeg', 'image/png', 'image/webp'];
    const allowedPdf = ['application/pdf'];
    if (file.fieldname === 'image' && allowedImage.includes(file.mimetype)) return cb(null, true);
    if (file.fieldname === 'pdf' && allowedPdf.includes(file.mimetype)) return cb(null, true);
    return cb(new Error('Invalid file type.'));
  },
  limits: { fileSize: 12 * 1024 * 1024 },
});

const router = express.Router();

const buildFileUrl = (req, filePath) => {
  if (!filePath) return '';
  if (filePath.startsWith('http://') || filePath.startsWith('https://')) return filePath;
  return `${req.protocol}://${req.get('host')}${filePath.replace(/\\/g, '/')}`;
};

const normalizeSkills = (skills) => {
  if (!skills) return [];
  if (Array.isArray(skills)) return skills.map((skill) => skill.trim()).filter(Boolean);
  return skills.split(',').map((skill) => skill.trim()).filter(Boolean);
};

const deleteLocalFile = (filePath) => {
  if (!filePath || filePath.startsWith('http://') || filePath.startsWith('https://')) return;
  const normalized = filePath.replace(/\\/g, '/').replace(/^\//, '');
  const localPath = path.join(__dirname, '..', normalized);
  if (fs.existsSync(localPath)) fs.unlinkSync(localPath);
};

const formatCertificate = (certificate, req) => ({
  ...certificate.toObject(),
  image: buildFileUrl(req, certificate.image),
  pdf: buildFileUrl(req, certificate.pdf),
});

router.get('/', async (req, res) => {
  try {
    const certificates = await Certificate.find().sort({ issueDate: -1 });
    res.json(certificates.map((certificate) => formatCertificate(certificate, req)));
  } catch (error) {
    res.status(500).json({ error: 'Unable to fetch certificates.' });
  }
});

router.post('/', authenticate, upload.fields([{ name: 'image', maxCount: 1 }, { name: 'pdf', maxCount: 1 }]), async (req, res) => {
  try {
    const imageFile = req.files?.image?.[0];
    const pdfFile = req.files?.pdf?.[0];

    const certificate = new Certificate({
      title: req.body.title,
      organization: req.body.organization,
      issueDate: req.body.issueDate ? new Date(req.body.issueDate) : undefined,
      description: req.body.description,
      skills: normalizeSkills(req.body.skills),
      image: imageFile ? `/uploads/certificates/${imageFile.filename}` : req.body.image,
      pdf: pdfFile ? `/uploads/certificates/${pdfFile.filename}` : req.body.pdf,
      certificateLink: req.body.certificateLink || '',
    });

    await certificate.save();
    res.status(201).json(formatCertificate(certificate, req));
  } catch (error) {
    res.status(400).json({ error: error.message || 'Unable to create certificate.' });
  }
});

router.put('/:id', authenticate, upload.fields([{ name: 'image', maxCount: 1 }, { name: 'pdf', maxCount: 1 }]), async (req, res) => {
  try {
    const certificate = await Certificate.findById(req.params.id);
    if (!certificate) return res.status(404).json({ error: 'Certificate not found.' });

    const imageFile = req.files?.image?.[0];
    const pdfFile = req.files?.pdf?.[0];

    if (imageFile && certificate.image) deleteLocalFile(certificate.image);
    if (pdfFile && certificate.pdf) deleteLocalFile(certificate.pdf);

    certificate.title = req.body.title;
    certificate.organization = req.body.organization;
    certificate.issueDate = req.body.issueDate ? new Date(req.body.issueDate) : certificate.issueDate;
    certificate.description = req.body.description;
    certificate.skills = normalizeSkills(req.body.skills);
    certificate.image = imageFile ? `/uploads/certificates/${imageFile.filename}` : req.body.image || certificate.image;
    certificate.pdf = pdfFile ? `/uploads/certificates/${pdfFile.filename}` : req.body.pdf || certificate.pdf;
    certificate.certificateLink = req.body.certificateLink || certificate.certificateLink;

    await certificate.save();
    res.json(formatCertificate(certificate, req));
  } catch (error) {
    res.status(400).json({ error: error.message || 'Unable to update certificate.' });
  }
});

router.delete('/:id', authenticate, async (req, res) => {
  try {
    const certificate = await Certificate.findByIdAndDelete(req.params.id);
    if (!certificate) return res.status(404).json({ error: 'Certificate not found.' });
    deleteLocalFile(certificate.image);
    deleteLocalFile(certificate.pdf);
    res.json({ message: 'Certificate deleted.' });
  } catch (error) {
    res.status(500).json({ error: 'Unable to delete certificate.' });
  }
});

export default router;
