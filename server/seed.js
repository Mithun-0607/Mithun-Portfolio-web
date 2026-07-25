import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Project from './models/Project.js';
import Certificate from './models/Certificate.js';

dotenv.config();

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/portfolio';

const projects = [
  {
    title: 'Cloud Cost Optimizer',
    description: 'A platform that analyzes cloud spending and recommends optimizations for AWS resources.',
    technologies: ['Node.js', 'React', 'Express', 'AWS EC2', 'MongoDB'],
    github: 'https://github.com/mithunbalaji/cloud-cost-optimizer',
    demo: 'https://cloud-cost-optimizer.example.com',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Resume Analyzer',
    description: 'An AI-powered resume review tool that provides feedback on skills, keywords, and structure.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'AI'],
    github: 'https://github.com/mithunbalaji/resume-analyzer',
    demo: 'https://resume-analyzer.example.com',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Temple Crowd Management System',
    description: 'A smart system that monitors visitor flow and optimizes crowd movement for large religious sites.',
    technologies: ['React', 'Node.js', 'MongoDB', 'AWS S3'],
    github: 'https://github.com/mithunbalaji/temple-crowd-management',
    demo: 'https://temple-crowd.example.com',
    image: 'https://images.unsplash.com/photo-1493244040629-496f6d136cc3?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Smart Wheelchair',
    description: 'An intelligent wheelchair control interface with voice commands and obstacle detection.',
    technologies: ['Node.js', 'Express', 'React', 'MongoDB'],
    github: 'https://github.com/mithunbalaji/smart-wheelchair',
    demo: 'https://smart-wheelchair.example.com',
    image: 'https://images.unsplash.com/photo-1508973372272-6b0c81e6f4df?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'HireMe AI Interview Platform',
    description: 'A smart interview assistance platform that evaluates responses and provides feedback.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'AI'],
    github: 'https://github.com/mithunbalaji/hireme-ai',
    demo: 'https://hireme-ai.example.com',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
  },
];

const certificates = [
  {
    title: 'AWS Cloud Practitioner',
    organization: 'Amazon Web Services',
    issueDate: new Date('2025-06-12'),
    description: 'Validated understanding of cloud fundamentals, AWS architecture, and security best practices.',
    skills: ['AWS', 'Cloud Architecture', 'Security'],
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
    pdf: 'https://www.example.com/aws-cloud-practitioner.pdf',
    certificateLink: 'https://www.yourcertificateurl.com/aws-cloud-practitioner',
  },
  {
    title: 'Full Stack Web Development',
    organization: 'Udemy',
    issueDate: new Date('2025-03-20'),
    description: 'Hands-on project experience building responsive modern web applications with the MERN stack.',
    skills: ['React', 'Node.js', 'Express', 'MongoDB'],
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
    pdf: 'https://www.example.com/full-stack-web-development.pdf',
    certificateLink: 'https://www.yourcertificateurl.com/full-stack-web-development',
  },
];

const seed = async () => {
  try {
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    await Project.deleteMany({});
    await Certificate.deleteMany({});

    await Project.insertMany(projects);
    await Certificate.insertMany(certificates);

    console.log('Seed completed');
    process.exit(0);
  } catch (error) {
    console.error('Seed error', error);
    process.exit(1);
  }
};

seed();
