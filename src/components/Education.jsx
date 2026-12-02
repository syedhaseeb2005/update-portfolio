import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '../data/portfolio';
import SectionHeading from './SectionHeading';

export default function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="05 / Education & Certification"
          title="Academic Foundation"
          subtitle="Continuous learning in computer science and modern full-stack engineering."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Education Timeline */}
          <div className="lg:col-span-7">
            <div className="relative ml-3 space-y-5 border-l border-sky-400/30 pl-7">
              {EDUCATION.map((item, idx) => (
                <motion.div
                  key={item.degree}
                  initial={{ opacity: 0, x: -16, filter: 'blur(4px)' }}
                  whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: idx * 0.08, duration: 0.45, ease: 'easeOut' }}
                  className="relative"
                >
                  <span className="absolute -left-[35px] top-4 flex h-4 w-4 items-center justify-center rounded-full border border-sky-400 bg-[#050B18]">
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                  </span>

                  <div className="glass-card rounded-2xl p-5 transition hover:border-sky-400/40">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-xs text-sky-600 dark:text-sky-400">
                        <GraduationCap className="h-3.5 w-3.5" />
                        {item.level}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-lg font-bold text-slate-900 dark:text-[#E6F1FF]">
                      {item.degree}
                    </h3>
                    <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
                      {item.institution}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="lg:col-span-5">
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: idx * 0.1, duration: 0.5, ease: 'easeOut' }}
                className="glass-card relative overflow-hidden rounded-2xl border border-violet-400/25 p-6 sm:p-7"
              >
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-violet-500/15 blur-2xl" />
                <div className="relative">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-violet-400/35 bg-violet-500/10 text-violet-500 dark:text-violet-300">
                    <Award className="h-6 w-6" />
                  </div>
                  <p className="mt-4 font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-violet-600 dark:text-violet-300">
                    Certification · {cert.date}
                  </p>
                  <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-xl font-bold text-slate-900 dark:text-[#E6F1FF]">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{cert.issuer}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
