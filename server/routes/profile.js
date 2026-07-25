import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import Profile from '../models/Profile.js';
import authenticate from '../middleware/authenticate.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadPath = path.join(__dirname, '../uploads/profile');
const resumePath = path.join(__dirname, '../uploads/resume');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadPath),
  filename: (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();
    const filename = `profile-${Date.now()}${extension}`;
    cb(null, filename);
  },
});

const resumeStorage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, resumePath),
  filename: (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();
    const filename = `resume-${Date.now()}${extension}`;
    cb(null, filename);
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

const resumeUpload = multer({
  storage: resumeStorage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ['application/pdf'];
    if (allowed.includes(file.mimetype)) cb(null, true);
    else cb(new Error('Only PDF resumes are allowed.'));
  },
});

const router = express.Router();

const buildUrl = (req, value) => {
  if (!value) return '';
  if (value.startsWith('http')) return value;
  return `${req.protocol}://${req.get('host')}${value.replace(/\\/g, '/')}`;
};

const parseSkills = (value) => {
  if (!value) return [];
  if (Array.isArray(value)) return value.map((item) => item.trim()).filter(Boolean);
  return value.split(',').map((item) => item.trim()).filter(Boolean);
};

const getProfile = async () => {
  let profile = await Profile.findOne();
  if (!profile) {
    profile = await Profile.create({});
  }
  return profile;
};

const serializeProfile = (req, profile) => {
  const data = profile.toObject();
  data.profileImage = buildUrl(req, data.profileImage);
  data.resume = buildUrl(req, data.resume);
  return data;
};

router.get('/', async (req, res) => {
  try {
    const profile = await getProfile();
    res.json(serializeProfile(req, profile));
  } catch (error) {
    res.status(500).json({ error: 'Unable to fetch profile.' });
  }
});

router.put('/', authenticate, async (req, res) => {
  try {
    const profile = await getProfile();
    profile.name = req.body.name || profile.name;
    profile.role = req.body.role || profile.role;
    profile.about = req.body.about || profile.about;
    profile.phone = req.body.phone || profile.phone;
    profile.email = req.body.email || profile.email;
    profile.github = req.body.github || profile.github;
    profile.linkedin = req.body.linkedin || profile.linkedin;
    profile.resume = req.body.resume || profile.resume;
    profile.skills = {
      programming: req.body.skillsProgramming ? parseSkills(req.body.skillsProgramming) : profile.skills.programming,
      frontend: req.body.skillsFrontend ? parseSkills(req.body.skillsFrontend) : profile.skills.frontend,
      backend: req.body.skillsBackend ? parseSkills(req.body.skillsBackend) : profile.skills.backend,
      database: req.body.skillsDatabase ? parseSkills(req.body.skillsDatabase) : profile.skills.database,
      cloud: req.body.skillsCloud ? parseSkills(req.body.skillsCloud) : profile.skills.cloud,
      tools: req.body.skillsTools ? parseSkills(req.body.skillsTools) : profile.skills.tools,
    };
    await profile.save();
    res.json(serializeProfile(req, profile));
  } catch (error) {
    res.status(400).json({ error: 'Unable to update profile.' });
  }
});

router.post('/upload-image', authenticate, upload.single('profileImage'), async (req, res) => {
  try {
    const profile = await getProfile();
    if (profile.profileImage) {
      const oldPath = path.join(__dirname, '..', profile.profileImage.replace(/^\//, ''));
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    }
    profile.profileImage = `/uploads/profile/${req.file.filename}`;
    await profile.save();
    res.json(serializeProfile(req, profile));
  } catch (error) {
    res.status(400).json({ error: error.message || 'Unable to upload image.' });
  }
});

router.post('/upload-resume', authenticate, resumeUpload.single('resume'), async (req, res) => {
  try {
    const profile = await getProfile();
    if (profile.resume && profile.resume.startsWith('/uploads/resume/')) {
      const oldPath = path.join(__dirname, '..', profile.resume.replace(/^\//, ''));
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    }
    profile.resume = `/uploads/resume/${req.file.filename}`;
    await profile.save();
    res.json(serializeProfile(req, profile));
  } catch (error) {
    res.status(400).json({ error: error.message || 'Unable to upload resume.' });
  }
});

router.delete('/image', authenticate, async (req, res) => {
  try {
    const profile = await getProfile();
    if (profile.profileImage && profile.profileImage.startsWith('/uploads/profile/')) {
      const oldPath = path.join(__dirname, '..', profile.profileImage);
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    }
    profile.profileImage = '';
    await profile.save();
    res.json(serializeProfile(req, profile));
  } catch (error) {
    res.status(400).json({ error: 'Unable to remove profile image.' });
  }
});

export default router;
