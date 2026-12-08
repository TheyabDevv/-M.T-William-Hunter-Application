import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { Language, TranslationContent } from '../data/translations';
import { TalonBadge } from './TalonBadge';

interface EntryGateProps {
  lang: Language;
  t: TranslationContent['entryGate'];
  onChangeLang: (lang: Language) => void;
  onEnter: () => void;
}

export function EntryGate({
  lang,
  t,
  onChangeLang,
  onEnter,
}: EntryGateProps) {
  return (
    <motion.div
      key="entry-gate"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-20 flex min-h-screen w-full flex-col justify-between px-5 py-6 sm:px-8"
    >
      {/* Top Language Bar */}
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-end">
        <div
          role="group"
          aria-label="Language selection"
          className="flex items-center border border-[#C5A45A]/45 bg-[#21080E]"
        >
          <button
            type="button"
            onClick={() => onChangeLang('en')}
            aria-pressed={lang === 'en'}
            className={`min-h-[36px] px-3 py-1.5 text-[11px] font-semibold tracking-[0.14em] whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#C5A45A] ${
              lang === 'en'
                ? 'bg-[#C5A45A] text-[#160509]'
                : 'text-[#C8B5BA] hover:text-[#F4F1F2]'
            }`}
          >
            {t.english}
          </button>
          <button
            type="button"
            onClick={() => onChangeLang('ar')}
            aria-pressed={lang === 'ar'}
            className={`min-h-[36px] px-3 py-1.5 text-[12px] font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#C5A45A] ${
              lang === 'ar'
                ? 'bg-[#C5A45A] text-[#160509]'
                : 'text-[#C8B5BA] hover:text-[#F4F1F2]'
            }`}
          >
            {t.arabic}
          </button>
        </div>
      </div>

      {/* Centered Entry Card */}
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center py-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          <TalonBadge size={116} glow />

          <div className="mt-7 flex items-center gap-3 text-[11px] font-semibold tracking-[0.26em] text-[#C5A45A] sm:text-xs">
            <span>{t.organization}</span>
            <span className="text-[#C5A45A]/45" aria-hidden="true">
              ·
            </span>
            <span>{t.department}</span>
          </div>

          <h1 className="mt-4 font-display text-4xl font-bold tracking-[0.1em] text-[#F4F1F2] uppercase sm:text-6xl">
            {t.applicantName}
          </h1>

          <div className="my-6 h-[1px] w-48 bg-gradient-to-r from-transparent via-[#C5A45A]/65 to-transparent" />

          <p className="text-xs font-semibold tracking-[0.2em] text-[#C8B5BA] sm:text-sm">
            {t.classification}
          </p>

          <button
            type="button"
            onClick={onEnter}
            className="group mt-10 flex min-h-[52px] cursor-pointer items-center gap-3.5 border border-[#C5A45A] bg-[#21080E]/90 px-8 py-3.5 text-xs font-bold tracking-[0.22em] text-[#F4F1F2] shadow-[0_12px_36px_rgba(0,0,0,0.5)] transition-all duration-200 hover:bg-[#C5A45A] hover:text-[#160509] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A45A] sm:text-sm"
          >
            <ShieldCheck className="h-4 w-4 text-[#C5A45A] transition-colors group-hover:text-[#160509]" />
            <span>{t.clickToView}</span>
            <ArrowRight
              className={`h-4 w-4 text-[#C5A45A] transition-transform duration-200 group-hover:text-[#160509] ${
                lang === 'ar'
                  ? 'rotate-180 group-hover:-translate-x-1'
                  : 'group-hover:translate-x-1'
              }`}
            />
          </button>
        </motion.div>
      </div>

      {/* Bottom Hairline Accent */}
      <div className="mx-auto w-full max-w-[1440px]">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#C5A45A]/25 to-transparent" />
      </div>
    </motion.div>
  );
}
