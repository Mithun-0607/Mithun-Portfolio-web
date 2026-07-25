import mongoose from 'mongoose';

const certificateSchema = new mongoose.Schema({
  title: { type: String, required: true },
  organization: { type: String, required: true },
  issueDate: { type: Date, required: true },
  description: { type: String, required: true },
  skills: { type: [String], default: [] },
  image: { type: String, required: true },
  pdf: { type: String, required: true },
  certificateLink: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now },
});

const Certificate = mongoose.model('Certificate', certificateSchema);
export default Certificate;
