import { motion } from 'framer-motion';
import LoadingSpinner from './LoadingSpinner';

function Certificates({ certificates = [], loading }) {
  return (
    <section id="certificates" className="section border-t border-white/10 px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 space-y-4">
          <span className="inline-flex rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-200 ring-1 ring-cyan-500/20">
            Certificates
          </span>
          <h2 className="text-4xl font-semibold text-white">Verified learning and professional recognition.</h2>
          <p className="max-w-2xl text-slate-400 leading-8">
            Browse certificates that show real-world learning, cloud skills, and development mastery.
          </p>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : certificates.length ? (
          <div className="grid gap-6 lg:grid-cols-3">
            {certificates.map((certificate) => (
              <motion.article
                key={certificate._id}
                className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:bg-slate-900"
                whileHover={{ y: -6 }}
              >
                <div className="aspect-[16/10] overflow-hidden rounded-3xl bg-slate-800">
                  <img
                    src={certificate.image}
                    alt={certificate.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">{certificate.organization}</p>
                      <h3 className="mt-3 text-2xl font-semibold text-white">{certificate.title}</h3>
                    </div>
                    <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-200">
                      {new Date(certificate.issueDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                    </span>
                  </div>

                  <p className="mt-4 text-slate-300 leading-7">{certificate.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {certificate.skills.map((skill) => (
                      <span key={skill} className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs text-cyan-100">
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={certificate.certificateLink || certificate.pdf}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
                    >
                      View Certificate
                    </a>
                    <a
                      href={certificate.pdf}
                      target="_blank"
                      rel="noreferrer"
                      download
                      className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-white transition hover:border-cyan-400"
                    >
                      Download Certificate
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-10 text-center text-slate-300">
            <p className="text-lg">No certificates available yet. Check back soon.</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default Certificates;
