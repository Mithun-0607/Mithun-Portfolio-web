import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import Project from '../models/Project.js';
import authenticate from '../middleware/authenticate.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsPath = path.join(__dirname, '../uploads/projects');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsPath),
  filename: (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();
    const baseName = path.basename(file.originalname, extension).replace(/[^a-z0-9]/gi, '-').toLowerCase();
    cb(null, `${Date.now()}-${baseName}${extension}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (allowed.includes(file.mimetype)) cb(null, true);
    else cb(new Error('Only JPG, PNG, and WEBP images are allowed.'));
  },
});

const router = express.Router();

const buildUrl = (req, value) => {
  if (!value) return '';
  if (value.startsWith('http://') || value.startsWith('https://')) return value;
  return `${req.protocol}://${req.get('host')}${value.replace(/\\/g, '/')}`;
};

const deleteLocalFile = (filePath) => {
  if (!filePath || filePath.startsWith('http://') || filePath.startsWith('https://')) return;
  const normalized = filePath.replace(/\\/g, '/').replace(/^\//, '');
  const localPath = path.join(__dirname, '..', normalized);
  if (fs.existsSync(localPath)) fs.unlinkSync(localPath);
};

const serializeProject = (project, req) => ({
  ...project.toObject(),
  image: buildUrl(req, project.image),
});

router.get('/', async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects.map((project) => serializeProject(project, req)));
  } catch (error) {
    res.status(500).json({ error: 'Unable to fetch projects.' });
  }
});

router.post('/', authenticate, upload.single('image'), async (req, res) => {
  try {
    const imageFile = req.file;
    const project = new Project({
      title: req.body.title,
      description: req.body.description,
      technologies: req.body.technologies ? req.body.technologies.split(',').map((tech) => tech.trim()).filter(Boolean) : [],
      github: req.body.github,
      demo: req.body.demo,
      image: imageFile ? `/uploads/projects/${imageFile.filename}` : req.body.image,
    });
    await project.save();
    res.status(201).json(serializeProject(project, req));
  } catch (error) {
    res.status(400).json({ error: error.message || 'Unable to create project.' });
  }
});

router.put('/:id', authenticate, upload.single('image'), async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ error: 'Project not found.' });

    if (req.file && project.image) {
      deleteLocalFile(project.image);
    }

    project.title = req.body.title || project.title;
    project.description = req.body.description || project.description;
    project.technologies = req.body.technologies ? req.body.technologies.split(',').map((tech) => tech.trim()).filter(Boolean) : project.technologies;
    project.github = req.body.github || project.github;
    project.demo = req.body.demo || project.demo;
    project.image = req.file ? `/uploads/projects/${req.file.filename}` : (req.body.image || project.image);

    await project.save();
    res.json(serializeProject(project, req));
  } catch (error) {
    res.status(400).json({ error: error.message || 'Unable to update project.' });
  }
});

router.delete('/:id', authenticate, async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ error: 'Project not found.' });
    deleteLocalFile(project.image);
    res.json({ message: 'Project deleted.' });
  } catch (error) {
    res.status(500).json({ error: 'Unable to delete project.' });
  }
});

export default router;
