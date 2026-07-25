const skillGroups = [
  {
    title: 'Programming Languages',
    skills: ['Java', 'Python', 'C'],
  },
  {
    title: 'Frontend',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express.js'],
  },
  {
    title: 'Database',
    skills: ['MongoDB', 'MySQL'],
  },
  {
    title: 'Cloud',
    skills: ['AWS EC2', 'AWS S3', 'AWS IAM'],
  },
  {
    title: 'Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Figma', 'Postman'],
  },
];

function Skills() {
  return (
    <section id="skills" className="section px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 space-y-4 text-slate-100">
          <span className="inline-flex rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200 ring-1 ring-cyan-500/20">
            Skills
          </span>
          <h2 className="text-4xl font-semibold text-white">Technical skills that power modern products.</h2>
          <p className="max-w-2xl text-slate-400 leading-8">
            From backend APIs to polished interfaces, these are the technologies I use to ship full-stack applications.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title} className="rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-xl">
              <h3 className="text-xl font-semibold text-white">{group.title}</h3>
              <div className="mt-5 flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span key={skill} className="rounded-2xl bg-white/5 px-4 py-2 text-sm text-slate-200 ring-1 ring-white/10">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
