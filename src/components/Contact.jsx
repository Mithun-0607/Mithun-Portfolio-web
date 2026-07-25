import { useState } from 'react';
import axios from 'axios';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiMail, FiPhone } from 'react-icons/fi';

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus('');
    setSuccess('');
    setSubmitting(true);

    try {
      await axios.post('/api/contact', form);
      setSuccess('Thank you! Your message has been sent successfully.');
      setForm({ name: '', email: '', message: '' });
    } catch (error) {
      setStatus(error.response?.data?.error || 'Unable to send message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            <span className="inline-flex rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200 ring-1 ring-cyan-500/20">
              Contact
            </span>
            <h2 className="text-4xl font-semibold text-white">Let's Connect</h2>
            <p className="max-w-2xl text-slate-400 leading-8">
              I'm always interested in collaborating on innovative projects, internships, hackathons, and open-source development.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl">
                <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">Email</p>
                <a href="mailto:mithunbalaji@gmail.com" className="mt-3 block text-xl font-semibold text-white">
                  mithunbalaji@gmail.com
                </a>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl">
                <p className="text-sm uppercase tracking-[0.2em] text-cyan-200">Phone</p>
                <a href="tel:+919876543210" className="mt-3 block text-xl font-semibold text-white">
                  +91 9345341809
                </a>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3 text-slate-300">
              <a href="https://github.com/Mithun-0607" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-2xl bg-slate-900/80 px-4 py-3 transition hover:bg-slate-800">
                <FaGithub /> GitHub
              </a>
              <a href="https://www.linkedin.com/in/mithun-balaji-b60b4a327" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-2xl bg-slate-900/80 px-4 py-3 transition hover:bg-slate-800">
                <FaLinkedin /> LinkedIn
              </a>
              <a href="mailto:mithun.balaji1707@gmail.com" className="inline-flex items-center gap-2 rounded-2xl bg-slate-900/80 px-4 py-3 transition hover:bg-slate-800">
                <FiMail /> Email
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-5">
              <label className="block text-sm text-slate-300">
                Name
                <input
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                  placeholder="Your name"
                  required
                />
              </label>
              <label className="block text-sm text-slate-300">
                Email
                <input
                  value={form.email}
                  onChange={(event) => setForm({ ...form, email: event.target.value })}
                  className="mt-3 w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                  placeholder="you@example.com"
                  type="email"
                  required
                />
              </label>
              <label className="block text-sm text-slate-300">
                Message
                <textarea
                  value={form.message}
                  onChange={(event) => setForm({ ...form, message: event.target.value })}
                  className="mt-3 h-36 w-full rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-3 text-white outline-none transition focus:border-cyan-400 resize-none"
                  placeholder="Tell me about your project"
                  required
                />
              </label>
              <button type="submit" disabled={submitting} className="w-full rounded-3xl bg-cyan-500 px-5 py-4 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:bg-cyan-500/60">
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
              {success && <p className="mt-4 text-sm text-emerald-300">{success}</p>}
              {status && <p className="mt-4 text-sm text-rose-400">{status}</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
