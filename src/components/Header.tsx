import { Language, TranslationContent } from '../data/translations';
import { TalonBadge } from './TalonBadge';

interface HeaderProps {
  lang: Language;
  t: TranslationContent['nav'];
  onChangeLang: (lang: Language) => void;
  onOpenStrengths: () => void;
  onOpenPersonnel: () => void;
  onResetHome: () => void;
}

export function Header({
  lang,
  t,
  onChangeLang,
  onOpenStrengths,
  onOpenPersonnel,
  onResetHome,
}: HeaderProps) {
  return (
    <header className="relative z-30 w-full border-b border-[#C5A45A]/25 bg-[#160509]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:flex-nowrap lg:gap-8">
        {/* LEFT: State of Talon Official Crest & Brand */}
        <button
          type="button"
          onClick={onResetHome}
          className="group flex shrink-0 items-center gap-3.5 text-start transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A45A]"
        >
          <TalonBadge size={42} glow />
          <div className="flex flex-col leading-tight">
            <span className="font-display text-base font-bold tracking-[0.14em] text-[#F4F1F2] whitespace-nowrap sm:text-lg">
              {t.brand}
            </span>
            <span className="text-[10px] font-semibold tracking-[0.22em] text-[#C5A45A] whitespace-nowrap">
              {t.brandSub}
            </span>
          </div>
        </button>

        {/* CENTER: Classification Label */}
        <div className="hidden items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-[#C5A45A]/90 xl:flex">
          <span className="whitespace-nowrap">{t.fileLabel}</span>
          <span className="text-[#C5A45A]/40" aria-hidden="true">
            —
          </span>
          <span className="whitespace-nowrap text-[#C8B5BA]">{t.classifiedLabel}</span>
        </div>

        {/* RIGHT: Language Switch + Strengths + Personnel */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          {/* Segmented Language Toggle */}
          <div
            role="group"
            aria-label="Language selection"
            className="flex shrink-0 items-center border border-[#C5A45A]/45 bg-[#21080E]"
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

          <button
            type="button"
            onClick={onOpenStrengths}
            className="min-h-[36px] shrink-0 border border-[#C5A45A]/40 bg-[#21080E]/85 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#F4F1F2] whitespace-nowrap transition-all duration-150 hover:border-[#C5A45A] hover:bg-[#2E0C14] focus-visible:outline-2 focus-visible:outline-[#C5A45A]"
          >
            {t.myStrengths}
          </button>

          <button
            type="button"
            onClick={onOpenPersonnel}
            className="min-h-[36px] shrink-0 border border-[#C5A45A]/40 bg-[#21080E]/85 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#F4F1F2] whitespace-nowrap transition-all duration-150 hover:border-[#C5A45A] hover:bg-[#2E0C14] focus-visible:outline-2 focus-visible:outline-[#C5A45A]"
          >
            {t.personnel}
          </button>
        </div>
      </div>
    </header>
  );
}
