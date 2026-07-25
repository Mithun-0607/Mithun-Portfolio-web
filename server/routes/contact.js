import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const router = express.Router();

router.post('/', (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  // In production, wire this to an email service or CRM.
  console.log('New contact message:', { name, email, message });

  res.json({ message: 'Message received successfully.' });
});

export default router;
