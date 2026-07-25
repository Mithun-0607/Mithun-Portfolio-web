import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiMail } from 'react-icons/fi';
import heraImage from '../assets/hera.webp';

function Hero({ profile }) {
  const name = profile?.name || 'MITHUN BALAJI';
  const role = profile?.role || 'Computer Science Engineering Student | Full-Stack Developer | Cloud Computing Enthusiast';
  const about = profile?.about || 'I am a passionate Computer Science Engineering student focused on Full-Stack Web Development, Cloud Computing, and Artificial Intelligence. I enjoy building modern, scalable, and user-friendly applications while continuously improving my technical skills through real-world projects, internships, and hackathons.';
  const profileImage = profile?.profileImage || heraImage;
  const githubLink = profile?.github || 'https://github.com/Mithun-0607';
  const linkedinLink = profile?.linkedin || 'https://www.linkedin.com/in/mithun-balaji-b60b4a327';
  const emailLink = `mailto:${profile?.email || 'mithun.balaji1707@gmail.com'}`;
  const resumeLink = profile?.resume || '/resume.pdf';

  return (
    <section id="home" className="relative overflow-hidden py-24 lg:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.16),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(14,116,144,0.18),transparent_20%)]" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-16 px-6 md:flex-row md:items-center">
        <div className="space-y-7 md:w-6/12">
          <span className="inline-flex rounded-full bg-cyan-500/10 px-4 py-2 text-sm uppercase tracking-[0.25em] text-cyan-200 ring-1 ring-cyan-500/20">
            {role}
          </span>
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Hi, I&apos;m</p>
            <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl">
              {name}
            </h1>
            <p className="max-w-xl text-slate-300 leading-8">
              {about}
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <a
              href={resumeLink}
              className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-200"
            >
              Contact Me
            </a>
          </div>

          <div className="flex flex-wrap gap-4 text-slate-300">
            <a href={githubLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-2xl bg-slate-900/80 px-4 py-3 transition hover:bg-slate-800">
              <FaGithub /> GitHub
            </a>
            <a href={linkedinLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-2xl bg-slate-900/80 px-4 py-3 transition hover:bg-slate-800">
              <FaLinkedin /> LinkedIn
            </a>
            <a href={emailLink} className="inline-flex items-center gap-2 rounded-2xl bg-slate-900/80 px-4 py-3 transition hover:bg-slate-800">
              <FiMail /> Email
            </a>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative mx-auto flex h-130 w-full max-w-xl items-center justify-center md:w-6/12"
        >
          <div className="absolute inset-0 rounded-4xl bg-linear-to-br from-cyan-400/10 via-transparent to-slate-700/50 blur-3xl" />
          <div className="relative z-10 h-full w-full rounded-4xl border border-white/10 bg-slate-900/70 p-8 shadow-[0_35px_120px_rgba(14,25,37,0.35)] backdrop-blur-xl">
            <div className="relative h-full overflow-hidden rounded-4xl bg-slate-950">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.14),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(14,116,144,0.18),transparent_35%)]" />
              <div className="absolute left-1/2 top-0 h-full w-full -translate-x-1/2 rounded-full border border-cyan-400/10 opacity-60 blur-xl" />
              <div className="relative flex h-full flex-col items-center justify-center gap-5 p-10 text-center">
                <div className="h-52 w-52 overflow-hidden rounded-full border border-cyan-400/20 bg-slate-800 shadow-[0_35px_100px_rgba(14,116,144,0.15)]">
                  <img
                    src={profileImage}
                    alt={`${name} profile`}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="space-y-2">
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">{role}</p>
                  <p className="max-w-xs text-sm leading-7 text-slate-300">
                    I design smart systems that blend cloud optimization, AI, and responsive full-stack interfaces.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
