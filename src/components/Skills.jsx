import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/portfolio';
import SectionHeading from './SectionHeading';

const ALL_SKILLS = SKILL_GROUPS.flatMap((group) =>
  group.items.map((item) => ({ name: item, category: group.category, accent: group.accent }))
);

const ROW_ONE = ALL_SKILLS.slice(0, Math.ceil(ALL_SKILLS.length / 2));
const ROW_TWO = ALL_SKILLS.slice(Math.ceil(ALL_SKILLS.length / 2));

function MarqueeRow({ items, direction = 'left' }) {
  const doubled = [...items, ...items];
  return (
    <div className="relative overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div
        className={`flex w-max gap-3 ${
          direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'
        }`}
      >
        {doubled.map((skill, idx) => (
          <div
            key={`${skill.name}-${idx}`}
            className="glass-card flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-800 transition hover:border-sky-400/50 hover:shadow-[0_0_20px_rgba(56,189,248,0.18)] dark:text-[#E6F1FF]"
          >
            <span
              className={`h-2 w-2 rounded-full ${
                skill.accent === 'cyan' ? 'bg-sky-400' : 'bg-violet-400'
              }`}
            />
            <span>{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="02 / Skills"
          title="Technical Arsenal"
          subtitle="Full-stack technologies I use daily to ship fast, maintainable applications."
        />

        {/* Dual-direction infinite marquee (pauses on hover) */}
        <div className="marquee-group mb-12 space-y-2">
          <MarqueeRow items={ROW_ONE} direction="left" />
          <MarqueeRow items={ROW_TWO} direction="right" />
        </div>

        {/* Categorized Glowing Skill Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.08, duration: 0.45, ease: 'easeOut' }}
              className="glass-card group rounded-2xl p-6 transition hover:border-sky-400/40 hover:shadow-[0_0_30px_rgba(56,189,248,0.12)]"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-slate-900 dark:text-[#E6F1FF]">
                  {group.category}
                </h3>
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    group.accent === 'cyan'
                      ? 'bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.9)]'
                      : 'bg-violet-400 shadow-[0_0_10px_rgba(139,92,246,0.9)]'
                  }`}
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-slate-300/60 bg-white/60 px-2.5 py-1 font-[family-name:var(--font-mono)] text-xs text-slate-700 transition group-hover:border-sky-400/30 dark:border-sky-400/15 dark:bg-[#050B18]/60 dark:text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
