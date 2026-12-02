import { motion } from 'framer-motion';
import { Briefcase, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';
import SectionHeading from './SectionHeading';

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="03 / Experience"
          title="Work History"
          subtitle="Hands-on production experience building backend systems, admin panels, and React interfaces."
        />

        <div className="relative ml-3 border-l border-sky-400/30 pl-8 sm:ml-4 sm:pl-10">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={`${exp.company}-${idx}`}
              initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="relative pb-6"
            >
              {/* Timeline node */}
              <span className="absolute -left-[41px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-sky-400 bg-[#050B18] shadow-[0_0_16px_rgba(56,189,248,0.75)] sm:-left-[49px]">
                <span className="h-2 w-2 rounded-full bg-sky-400" />
              </span>

              <div className="glass-card rounded-2xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-sky-600 dark:text-sky-400">
                      <Briefcase className="h-4 w-4" />
                      <span className="font-[family-name:var(--font-mono)] text-xs font-medium uppercase tracking-wider">
                        {exp.period}
                      </span>
                    </div>
                    <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-slate-900 dark:text-[#E6F1FF]">
                      {exp.role}
                    </h3>
                    <p className="mt-1 flex flex-wrap items-center gap-2 text-base font-medium text-slate-700 dark:text-slate-300">
                      <span>{exp.company}</span>
                      <span className="text-slate-400">·</span>
                      <span className="inline-flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400">
                        <MapPin className="h-3.5 w-3.5 text-sky-400" />
                        {exp.location}
                      </span>
                    </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-sky-400/20 bg-sky-400/10 px-3 py-1 font-[family-name:var(--font-mono)] text-xs font-medium text-sky-700 dark:text-sky-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
