function About() {
  const stats = [
    {
      title: 'Education',
      description: 'B.E. Computer Science Engineering at Sri Sairam Engineering College',
    },
    {
      title: 'Career Objective',
      description: 'To become a skilled Software Engineer specializing in Full-Stack Development and Cloud Computing by building impactful products that solve real-world problems and create meaningful user experiences.',
    },
    {
      title: 'College',
      description: 'Sri Sairam Engineering College, Chennai',
    },
    {
      title: 'Education',
      description: 'Bachelor of Engineering (B.E.) – Computer Science Engineering, 2024 – Present',
    },
    {
      title: 'Location',
      description: 'Chennai, Tamil Nadu, India',
    },
  ];

  return (
    <section id="about" className="section border-t border-white/10 px-6 py-20 text-slate-100">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl space-y-4">
          <span className="inline-flex rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200 ring-1 ring-cyan-500/20">
            About
          </span>
          <h2 className="text-4xl font-semibold text-white">About Me</h2>
          <p className="max-w-2xl text-slate-300 leading-8">
            I am a Computer Science Engineering student at Sri Sairam Engineering College with a strong passion for software development and cloud technologies.
          </p>
          <p className="mt-4 max-w-2xl text-slate-300 leading-8">
            I enjoy solving real-world problems by developing scalable web applications and AI-powered solutions. My interests include Full-Stack Development, Cloud Computing, AWS, Artificial Intelligence, and modern web technologies.
          </p>
          <p className="mt-4 max-w-2xl text-slate-300 leading-8">
            I believe in continuous learning through projects, certifications, internships, and hackathons.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => (
            <article key={item.title} className="rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-xl">
              <h3 className="text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-4 text-slate-400 leading-7">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
