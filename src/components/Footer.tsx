import { TranslationContent } from '../data/translations';
import { TalonBadge } from './TalonBadge';

interface FooterProps {
  t: TranslationContent['footer'];
}

export function Footer({ t }: FooterProps) {
  return (
    <footer className="relative z-10 mt-auto border-t border-[#C5A45A]/20 bg-[#160509]/95">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <div className="flex items-center gap-3">
          <TalonBadge size={30} />
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-[#C8B5BA]">
            <span className="text-[#F4F1F2]">{t.organization}</span>
            <span className="text-[#C5A45A]/60" aria-hidden="true">
              ·
            </span>
            <span className="text-[#C5A45A]">{t.department}</span>
          </div>
        </div>

        <p className="text-[10px] font-semibold tracking-[0.2em] text-[#C8B5BA]">
          {t.portal}
        </p>
      </div>
    </footer>
  );
}
