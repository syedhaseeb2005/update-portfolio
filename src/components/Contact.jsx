import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import MagneticButton from './MagneticButton';
import SectionHeading from './SectionHeading';
import { LinkedinIcon } from './SocialIcons';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name || 'Recruiter'}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="06 / Contact"
          title="Let’s Build Something Together"
          subtitle="Open to full-stack opportunities, Laravel/React roles, and impactful product teams."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="space-y-4 lg:col-span-5"
          >
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="glass-card flex items-center gap-4 rounded-2xl p-5 transition hover:border-sky-400/45"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-400/10 text-sky-500 dark:text-sky-300">
                <Mail className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="font-[family-name:var(--font-mono)] text-xs text-slate-500 dark:text-slate-400">
                  Email
                </p>
                <p className="truncate text-sm font-medium text-slate-900 dark:text-[#E6F1FF]">
                  {PERSONAL_INFO.email}
                </p>
              </div>
            </a>

            <a
              href={`tel:${PERSONAL_INFO.phone}`}
              className="glass-card flex items-center gap-4 rounded-2xl p-5 transition hover:border-sky-400/45"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-400/10 text-sky-500 dark:text-sky-300">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="font-[family-name:var(--font-mono)] text-xs text-slate-500 dark:text-slate-400">
                  Phone
                </p>
                <p className="text-sm font-medium text-slate-900 dark:text-[#E6F1FF]">
                  {PERSONAL_INFO.phone}
                </p>
              </div>
            </a>

            <div className="glass-card flex items-center gap-4 rounded-2xl p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-400/10 text-sky-500 dark:text-sky-300">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="font-[family-name:var(--font-mono)] text-xs text-slate-500 dark:text-slate-400">
                  Location
                </p>
                <p className="text-sm font-medium text-slate-900 dark:text-[#E6F1FF]">
                  {PERSONAL_INFO.location}
                </p>
              </div>
            </div>

            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="glass-card flex items-center gap-4 rounded-2xl p-5 transition hover:border-sky-400/45"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-400/10 text-violet-500 dark:text-violet-300">
                <LinkedinIcon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="font-[family-name:var(--font-mono)] text-xs text-slate-500 dark:text-slate-400">
                  LinkedIn
                </p>
                <p className="truncate text-sm font-medium text-slate-900 dark:text-[#E6F1FF]">
                  syed-haseeb-ahmed-80464025a
                </p>
              </div>
            </a>
          </motion.div>

          {/* Mailto Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ delay: 0.1, duration: 0.5, ease: 'easeOut' }}
            className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-xs font-medium uppercase tracking-wider text-slate-600 dark:text-slate-300"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Alex Morgan"
                  className="w-full rounded-xl border border-slate-300/70 bg-white/70 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 dark:border-sky-400/20 dark:bg-[#050B18]/70 dark:text-[#E6F1FF]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-xs font-medium uppercase tracking-wider text-slate-600 dark:text-slate-300"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="alex@company.com"
                  className="w-full rounded-xl border border-slate-300/70 bg-white/70 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 dark:border-sky-400/20 dark:bg-[#050B18]/70 dark:text-[#E6F1FF]"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-2 block text-xs font-medium uppercase tracking-wider text-slate-600 dark:text-slate-300"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about the role or project..."
                className="w-full resize-none rounded-xl border border-slate-300/70 bg-white/70 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 dark:border-sky-400/20 dark:bg-[#050B18]/70 dark:text-[#E6F1FF]"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Opens your default email client addressed to {PERSONAL_INFO.email}.
              </p>
              <MagneticButton
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:shadow-sky-500/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <Send className="h-4 w-4" />
                <span>Send Message</span>
              </MagneticButton>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
