import { FaGithub, FaLinkedin, FaArrowUp } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/80 py-10 text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 text-center sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Mithun Balaji. Designed and Developed by Mithun Balaji.</p>
        <div className="flex flex-wrap items-center justify-center gap-4 text-white">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="transition hover:text-cyan-300">
            <FaGithub size={18} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="transition hover:text-cyan-300">
            <FaLinkedin size={18} />
          </a>
          <a href="#home" className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-cyan-500/20">
            <FaArrowUp size={14} /> Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
