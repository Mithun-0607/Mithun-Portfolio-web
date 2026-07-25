import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema({
  name: { type: String, default: 'Mithun Balaji' },
  role: { type: String, default: 'Computer Science Engineering Student | Full-Stack Developer | Cloud Computing Enthusiast' },
  about: { type: String, default: 'I am a passionate Computer Science Engineering student focused on Full-Stack Web Development, Cloud Computing, and Artificial Intelligence. I enjoy building modern, scalable, and user-friendly applications while continuously improving my technical skills through real-world projects, internships, and hackathons.' },
  phone: { type: String, default: '+91 9345341809' },
  email: { type: String, default: 'Mithun.balaji1707@gmail.com' },
  github: { type: String, default: 'https://github.com/Mithun-0607' },
  linkedin: { type: String, default: 'https://www.linkedin.com/in/mithun-balaji-b60b4a327' },
  profileImage: { type: String, default: '' },
  resume: { type: String, default: '/resume.pdf' },
  skills: {
    programming: { type: [String], default: ['Java', 'Python', 'C'] },
    frontend: { type: [String], default: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Tailwind CSS'] },
    backend: { type: [String], default: ['Node.js', 'Express.js'] },
    database: { type: [String], default: ['MongoDB', 'MySQL'] },
    cloud: { type: [String], default: ['AWS EC2', 'AWS S3', 'AWS IAM'] },
    tools: { type: [String], default: ['Git', 'GitHub', 'VS Code', 'Figma', 'Postman'] },
  },
  createdAt: { type: Date, default: Date.now },
});

const Profile = mongoose.model('Profile', profileSchema);
export default Profile;
