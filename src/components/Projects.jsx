import { useMemo, useState } from 'react';
import ProjectCard from './ProjectCard';
import LoadingSpinner from './LoadingSpinner';

const defaultFilters = ['All', 'Frontend', 'Backend', 'Database', 'Cloud', 'Tools'];

function Projects({ projects = [], loading }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const technologyOptions = useMemo(() => {
    const options = new Set(defaultFilters);
    projects.forEach((project) => project.technologies.forEach((tech) => options.add(tech)));
    return Array.from(options);
  }, [projects]);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch = project.title.toLowerCase().includes(search.toLowerCase()) ||
        project.description.toLowerCase().includes(search.toLowerCase());
      const matchesFilter = filter === 'All' || project.technologies.includes(filter);
      return matchesSearch && matchesFilter;
    });
  }, [filter, projects, search]);

  return (
    <section id="projects" className="section border-t border-white/10 px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
          <div className="space-y-3">
            <span className="inline-flex rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200 ring-1 ring-cyan-500/20">
              Projects
            </span>
            <div>
              <h2 className="text-4xl font-semibold text-white">Selected work from the backend.</h2>
              <p className="mt-3 max-w-2xl text-slate-400 leading-8">
                Browse recent projects loaded dynamically from MongoDB with full web app support.
              </p>
            </div>
          </div>

          <Link
            to="/admin"
            className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            Add Project
          </Link>
        </div>

        <div className="grid gap-4 xl:grid-cols-[1fr_240px]">
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search projects"
                className="rounded-3xl border border-white/10 bg-slate-950/80 px-5 py-3 text-white outline-none transition focus:border-cyan-400"
              />
              <select
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
                className="rounded-3xl border border-white/10 bg-slate-950/80 px-5 py-3 text-white outline-none transition focus:border-cyan-400"
              >
                {technologyOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="hidden rounded-3xl border border-white/10 bg-slate-900/80 p-6 text-slate-300 xl:block">
            <h3 className="text-lg font-semibold text-white">Quick filters</h3>
            <p className="mt-3 text-slate-400">Filter by technology to find the right project faster.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {defaultFilters.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={`rounded-full px-4 py-2 text-sm transition ${filter === item ? 'bg-cyan-500 text-slate-950' : 'bg-white/5 text-slate-200 hover:bg-white/10'}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : (
          <div className="mt-10 grid gap-8 xl:grid-cols-2">
            {filteredProjects.length ? (
              filteredProjects.map((project) => (
                <ProjectCard key={project._id} project={project} />
              ))
            ) : (
              <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-10 text-center text-slate-300">
                <p className="text-lg">No projects found matching that criteria.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;
