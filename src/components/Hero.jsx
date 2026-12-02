import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Code2,
  Download,
  Mail,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import MagneticButton from './MagneticButton';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

function RoleTypewriter({ roles }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const speed = deleting ? 36 : 65;

    const timer = setTimeout(() => {
      if (!deleting && displayed.length < current.length) {
        setDisplayed(current.slice(0, displayed.length + 1));
      } else if (!deleting && displayed.length === current.length) {
        setTimeout(() => setDeleting(true), 1500);
      } else if (deleting && displayed.length > 0) {
        setDisplayed(current.slice(0, displayed.length - 1));
      } else if (deleting && displayed.length === 0) {
        setDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayed, deleting, roleIndex, roles]);

  return (
    <span className="inline-flex items-center font-[family-name:var(--font-mono)] text-base font-medium text-sky-600 sm:text-lg dark:text-sky-300">
      <span>{displayed}</span>
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-5 w-[2px] animate-pulse bg-sky-400"
      />
    </span>
  );
}

function DeveloperCardFallback() {
  return (
    <div className="relative w-full max-w-[440px]">
      {/* Subtle ambient glow behind the terminal card */}
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-sky-500/20 via-cyan-400/10 to-violet-500/20 blur-2xl"
      />

      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="relative overflow-hidden rounded-2xl border border-sky-400/30 bg-[#071226]/95 shadow-[0_20px_70px_rgba(5,11,24,0.75)] backdrop-blur-xl"
      >
        {/* Top Window Bar */}
        <div className="flex items-center justify-between border-b border-sky-400/15 bg-[#050B18]/80 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/85" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/85" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/85" />
            <span className="ml-2 flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-xs text-slate-400">
              <Terminal className="h-3.5 w-3.5 text-sky-400" />
              haseeb.profile.js
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-medium text-emerald-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Active
          </span>
        </div>

        {/* Profile Identity Strip */}
        <div className="flex items-center gap-4 border-b border-sky-400/10 px-5 py-4">
          <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-sky-400/40 bg-gradient-to-br from-[#0A1730] to-[#1F4E79]/60 shadow-[0_0_24px_rgba(56,189,248,0.25)]">
            <span className="font-[family-name:var(--font-display)] text-xl font-bold text-gradient">
              {PERSONAL_INFO.initials}
            </span>
          </div>
          <div className="min-w-0">
            <p className="truncate font-[family-name:var(--font-display)] text-base font-bold text-[#E6F1FF]">
              {PERSONAL_INFO.name}
            </p>
            <p className="truncate font-[family-name:var(--font-mono)] text-xs text-sky-300/90">
              Laravel · React.js · MySQL
            </p>
          </div>
        </div>

        {/* Syntax-Highlighted Code Block */}
        <div className="px-5 py-4 font-[family-name:var(--font-mono)] text-xs leading-6 sm:text-[13px]">
          <div className="text-slate-400">
            <span className="text-violet-400">const</span>{' '}
            <span className="text-sky-300">developer</span>{' '}
            <span className="text-slate-400">=</span> {'{'}
          </div>

          <div className="pl-4">
            <span className="text-slate-400">role:</span>{' '}
            <span className="text-emerald-300">&apos;Full Stack Developer&apos;</span>,
          </div>
          <div className="pl-4">
            <span className="text-slate-400">company:</span>{' '}
            <span className="text-emerald-300">&apos;Weblinx Solutions&apos;</span>,
          </div>
          <div className="pl-4">
            <span className="text-slate-400">experience:</span>{' '}
            <span className="text-amber-300">&apos;Jun 2024 – Present&apos;</span>,
          </div>
          <div className="pl-4">
            <span className="text-slate-400">stack:</span> [
            <span className="text-sky-300">&apos;Laravel&apos;</span>,{' '}
            <span className="text-sky-300">&apos;React.js&apos;</span>,{' '}
            <span className="text-sky-300">&apos;Next.js&apos;</span>,{' '}
            <span className="text-sky-300">&apos;MySQL&apos;</span>],
          </div>
          
          <div className="pl-4">
            <span className="text-slate-400">location:</span>{' '}
            <span className="text-emerald-300">&apos;Karachi, Pakistan&apos;</span>,
          </div>

          <div className="text-slate-400">{'};'}</div>
        </div>

        {/* Bottom Status Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-sky-400/15 bg-[#050B18]/75 px-5 py-3">
          <div className="flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[11px] text-slate-400">
            <Code2 className="h-3.5 w-3.5 text-sky-400" />
            <span>REST APIs · JWT · MERN</span>
          </div>
          <span className="font-[family-name:var(--font-mono)] text-[11px] text-sky-400">
            BSCS (6th Sem)
          </span>
        </div>
      </motion.div>
    </div>
  );
}

export default function Hero({ onViewProjects }) {
  const [imgError, setImgError] = useState(false);
  const letters = PERSONAL_INFO.name.split('');

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center pt-28 pb-20 sm:pt-32"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        {/* Left: Intro */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3.5 py-1.5 text-xs font-medium text-sky-700 dark:text-sky-300"
          >
            <Sparkles className="h-3.5 w-3.5 text-sky-400" />
            <span>Available for Full Stack & Laravel/React Roles</span>
          </motion.div>

          {/* Letter-by-letter Name Reveal with Shimmer */}
          <h1
            aria-label={PERSONAL_INFO.name}
            className="font-[family-name:var(--font-display)] text-4xl leading-[1.1] font-bold tracking-tight sm:text-5xl lg:text-6xl"
          >
            {letters.map((char, idx) => (
              <motion.span
                key={`${char}-${idx}`}
                initial={{ opacity: 0, y: 22, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{
                  delay: 0.15 + idx * 0.025,
                  duration: 0.45,
                  ease: 'easeOut',
                }}
                className="name-shimmer inline-block"
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </h1>

          {/* Typing Role */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.45 }}
            className="mt-4 flex flex-wrap items-center gap-2"
          >
            <span className="font-[family-name:var(--font-mono)] text-sm text-slate-500 dark:text-slate-400">
              &gt;_
            </span>
            <RoleTypewriter roles={PERSONAL_INFO.roles} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.5 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300"
          >
            Building scalable web applications across real estate, logistics, ride-hailing, and
            enterprise admin systems with{' '}
            <span className="font-semibold text-slate-900 dark:text-white">Laravel</span>,{' '}
            <span className="font-semibold text-slate-900 dark:text-white">React.js</span>, and{' '}
            <span className="font-semibold text-slate-900 dark:text-white">MySQL</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.72, duration: 0.45 }}
            className="mt-4 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400"
          >
            <MapPin className="h-4 w-4 text-sky-400" />
            <span>{PERSONAL_INFO.location}</span>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              type="button"
              onClick={onViewProjects}
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-violet-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:shadow-sky-500/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              as="a"
              href={PERSONAL_INFO.resumePath}
              download="Syed_Haseeb_Ahmed_Resume.pdf"
              className="glass-card inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-slate-800 transition hover:border-sky-400/50 hover:text-sky-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 dark:text-[#E6F1FF] dark:hover:text-sky-300"
            >
              <Download className="h-4 w-4 text-sky-400" />
              <span>Download CV</span>
            </MagneticButton>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.92, duration: 0.5 }}
            className="mt-8 flex items-center gap-3"
          >
            <span className="font-[family-name:var(--font-mono)] text-xs text-slate-500 dark:text-slate-400">
              Connect:
            </span>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="glass-card flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 transition hover:-translate-y-0.5 hover:border-sky-400/50 hover:text-sky-500 dark:text-slate-300 dark:hover:text-sky-300"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="glass-card flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 transition hover:-translate-y-0.5 hover:border-sky-400/50 hover:text-sky-500 dark:text-slate-300 dark:hover:text-sky-300"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Send email"
              className="glass-card flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 transition hover:-translate-y-0.5 hover:border-sky-400/50 hover:text-sky-500 dark:text-slate-300 dark:hover:text-sky-300"
            >
              <Mail className="h-4 w-4" />
            </a>
          </motion.div>
        </div>

        {/* Right: Profile Photo (when added) or Interactive Developer Code Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.35, duration: 0.6, ease: 'easeOut' }}
          className="relative flex items-center justify-center lg:col-span-5"
        >
          {!imgError ? (
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative rounded-3xl bg-gradient-to-br from-sky-400 via-cyan-300/60 to-violet-500 p-[3px] shadow-[0_0_60px_rgba(56,189,248,0.22)]"
            >
              <div className="relative h-72 w-72 overflow-hidden rounded-[21px] bg-[#0A1730] sm:h-80 sm:w-80">
                <img
                  src={PERSONAL_INFO.profileImage}
                  alt={`${PERSONAL_INFO.name} — Full Stack Developer`}
                  width={320}
                  height={320}
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>
          ) : (
            <DeveloperCardFallback />
          )}
        </motion.div>
      </div>
    </section>
  );
}
