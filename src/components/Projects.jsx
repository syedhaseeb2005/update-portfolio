import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  Car,
  ExternalLink,
  Navigation,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import SectionHeading from './SectionHeading';

const ICON_MAP = {
  building: Building2,
  car: Car,
  ride: Navigation,
  truck: Truck,
  sparkles: Sparkles,
  admin: ShieldCheck,
};

function ProjectCover({ project }) {
  const Icon = ICON_MAP[project.iconType] || Sparkles;

  return (
    <div
      className={`relative h-48 w-full overflow-hidden rounded-t-2xl bg-gradient-to-br ${project.gradient} p-4`}
    >
      {/* Abstract SVG grid & shapes */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25 transition-transform duration-500 group-hover:scale-110"
        viewBox="0 0 400 200"
        fill="none"
      >
        <circle cx="330" cy="40" r="70" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1" />
        <circle cx="330" cy="40" r="42" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
        <path d="M0 150 Q120 110 240 150 T400 140" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" />
      </svg>

      {/* Browser / Device Mockup Frame */}
      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-xl border border-white/20 bg-[#050B18]/80 shadow-xl backdrop-blur-md transition-transform duration-500 group-hover:scale-[1.03]">
        <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400/80" />
            <span className="h-2 w-2 rounded-full bg-amber-400/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          </div>
          <span className="font-[family-name:var(--font-mono)] text-[10px] text-slate-400">
            {project.id}.app
          </span>
        </div>

        <div className="flex flex-1 items-center gap-4 px-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-sky-400/35 bg-sky-400/10 text-sky-300 shadow-[0_0_20px_rgba(56,189,248,0.2)]">
            <Icon className="h-6 w-6" />
          </div>
          <div className="min-w-0">
            <p className="truncate font-[family-name:var(--font-display)] text-base font-bold text-[#E6F1FF]">
              {project.title}
            </p>
            <p className="truncate text-xs text-slate-400">{project.subtitle}</p>
            {project.highlight && (
              <span className="mt-1.5 inline-block rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-medium text-emerald-300">
                {project.highlight}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * 10;
    const rotateX = (0.5 - py) * 10;

    setTilt({ rotateX, rotateY });
    setSpot({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
    setSpot((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay: index * 0.07, duration: 0.45, ease: 'easeOut' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: 'transform 0.18s ease-out',
      }}
      className="glass-card group relative flex flex-col overflow-hidden rounded-2xl border border-slate-300/60 transition-shadow hover:border-sky-400/45 hover:shadow-[0_12px_40px_rgba(56,189,248,0.14)] dark:border-sky-400/15"
    >
      {/* Cursor-following spotlight glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, rgba(56, 189, 248, 0.14), transparent 55%)`,
        }}
      />

      <ProjectCover project={project} />

      <div className="relative flex flex-1 flex-col p-6">
        <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-slate-900 dark:text-[#E6F1FF]">
          {project.title}
        </h3>
        <p className="mt-0.5 text-xs font-medium text-sky-600 dark:text-sky-400">
          {project.subtitle}
        </p>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {project.description}
        </p>

        {/* Live Links (for Admin Panels) */}
        {project.links && project.links.length > 0 && (
          <div className="mt-4 space-y-2 border-t border-slate-200/70 pt-4 dark:border-sky-400/15">
            {project.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-sky-400/25 bg-sky-400/10 px-3 py-2 text-xs font-medium text-sky-700 transition hover:border-sky-400/60 hover:bg-sky-400/20 dark:text-sky-300"
              >
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>{link.label}</span>
                </span>
                <span className="inline-flex items-center gap-1 font-[family-name:var(--font-mono)] text-[11px] text-slate-500 dark:text-slate-300">
                  {link.note}
                  <ExternalLink className="h-3 w-3" />
                </span>
              </a>
            ))}
          </div>
        )}

        {/* Stack Tags */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-slate-300/60 bg-white/60 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] text-slate-700 dark:border-sky-400/15 dark:bg-[#050B18]/70 dark:text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="04 / Projects"
          title="Featured Applications & Systems"
          subtitle="Real-world platforms across real estate, workshop operations, ride-hailing, logistics, cleaning services, and enterprise admin portals."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
