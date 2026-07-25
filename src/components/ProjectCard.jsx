import { FiExternalLink, FiGithub } from 'react-icons/fi';
import { motion } from 'framer-motion';

function ProjectCard({ project }) {
  return (
    <motion.article
      className="project-card bg-slate-900/70 border border-white/10 backdrop-blur-xl rounded-3xl p-6 shadow-2xl"
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      <div className="aspect-[16/10] overflow-hidden rounded-3xl bg-slate-800">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="mt-5">
        <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
        <p className="mt-3 text-slate-300">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-200"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-100 transition hover:border-cyan-400 hover:bg-cyan-500/20"
          >
            <FiGithub /> GitHub
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:border-cyan-400 hover:text-cyan-200"
          >
            <FiExternalLink /> Live Demo
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default ProjectCard;
