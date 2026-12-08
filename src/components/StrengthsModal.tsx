import { useEffect } from 'react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';
import { TranslationContent } from '../data/translations';
import { TalonBadge } from './TalonBadge';
import { StrengthIcon } from './StrengthIcon';

interface StrengthsModalProps {
  t: TranslationContent;
  onClose: () => void;
}

export function StrengthsModal({ t, onClose }: StrengthsModalProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0305]/85 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t.strengthsModal.title}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 12 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-[#C5A45A]/45 bg-[#1A060B] shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#C5A45A]/25 bg-[#21080E] px-6 py-5">
          <div className="flex items-center gap-3.5">
            <TalonBadge size={44} glow />
            <div>
              <h2 className="font-display text-xl font-bold tracking-[0.14em] text-[#F4F1F2]">
                {t.strengthsModal.title}
              </h2>
              <p className="text-[10px] font-semibold tracking-[0.2em] text-[#C5A45A]">
                {t.strengthsModal.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex min-h-[38px] items-center gap-1.5 border border-[#C5A45A]/50 bg-[#160509] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#F4F1F2] transition-colors hover:border-[#C5A45A] hover:bg-[#2E0C14] focus-visible:outline-2 focus-visible:outline-[#C5A45A]"
          >
            <X className="h-3.5 w-3.5 text-[#C5A45A]" />
            <span>{t.strengthsModal.close}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 p-6 md:grid-cols-2 lg:grid-cols-3">
          {t.cv.strengths.map((item) => (
            <div
              key={item.num}
              className="flex flex-col border border-[#521523]/85 bg-[#21080E] p-4 transition-colors duration-200 hover:border-[#C5A45A]/60 hover:bg-[#2E0C14]"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-xs font-bold tracking-[0.16em] text-[#C5A45A] tabular-nums">
                  {item.num}
                </span>
                <div className="flex h-8 w-8 items-center justify-center border border-[#C5A45A]/40 bg-[#160509] text-[#C5A45A]">
                  <StrengthIcon icon={item.icon} className="h-4 w-4" />
                </div>
              </div>
              <h3 className="mt-3.5 font-display text-sm font-bold tracking-[0.1em] text-[#F4F1F2]">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#C8B5BA] sm:text-[13px]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
