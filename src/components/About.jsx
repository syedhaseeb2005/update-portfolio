import { motion } from 'framer-motion';
import { Globe, Heart } from 'lucide-react';
import { INTERESTS, LANGUAGES, PERSONAL_INFO, QUICK_STATS } from '../data/portfolio';
import SectionHeading from './SectionHeading';

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="01 / About"
          title="Engineering Reliable Web Systems"
          subtitle="Focused on clean architecture, database performance, and intuitive user experiences."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <p className="text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-300">
              {PERSONAL_INFO.summary}
            </p>

            <div className="mt-8 grid gap-4 border-t border-slate-200/70 pt-6 sm:grid-cols-2 dark:border-sky-400/15">
              <div>
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-sky-600 dark:text-sky-400">
                  <Globe className="h-3.5 w-3.5" />
                  <span>Languages</span>
                </div>
                <ul className="space-y-1 text-sm text-slate-600 dark:text-slate-300">
                  {LANGUAGES.map((lang) => (
                    <li key={lang.name}>
                      <span className="font-medium text-slate-900 dark:text-white">{lang.name}</span>{' '}
                      <span className="text-slate-500 dark:text-slate-400">· {lang.level}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-violet-600 dark:text-violet-400">
                  <Heart className="h-3.5 w-3.5" />
                  <span>Interests</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {INTERESTS.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-slate-300/60 bg-white/50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-sky-400/20 dark:bg-slate-900/50 dark:text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Quick Stats */}
          <div className="grid gap-4 lg:col-span-5">
            {QUICK_STATS.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, x: 20, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: idx * 0.1, duration: 0.45, ease: 'easeOut' }}
                whileHover={{ y: -3 }}
                className="glass-card flex items-center justify-between rounded-2xl p-5 transition-shadow hover:shadow-[0_0_25px_rgba(56,189,248,0.12)]"
              >
                <div>
                  <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </p>
                  <p className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-gradient">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">{stat.detail}</p>
                </div>
                <div className="h-10 w-1 rounded-full bg-gradient-to-b from-sky-400 to-violet-500 opacity-75" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
