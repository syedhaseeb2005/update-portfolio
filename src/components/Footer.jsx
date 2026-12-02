import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ onBackToTop }) {
  return (
    <footer className="border-t border-slate-300/60 py-8 dark:border-sky-400/15">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <p className="text-center text-sm text-slate-600 dark:text-slate-400">
          © {CURRENT_YEAR}{' '}
          <span className="font-medium text-slate-900 dark:text-[#E6F1FF]">
            {PERSONAL_INFO.name}
          </span>
        </p>

        <button
          type="button"
          onClick={onBackToTop}
          aria-label="Back to top"
          className="glass-card inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium text-slate-700 transition hover:border-sky-400/50 hover:text-sky-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 dark:text-slate-300 dark:hover:text-sky-300"
        >
          <span>Back to Top</span>
          <ArrowUp className="h-3.5 w-3.5 text-sky-400" />
        </button>
      </div>
    </footer>
  );
}
