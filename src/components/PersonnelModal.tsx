import { useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Briefcase,
  Building2,
  ClipboardList,
  Shield,
  User,
  X,
} from 'lucide-react';
import { TranslationContent } from '../data/translations';
import { TalonBadge } from './TalonBadge';

interface PersonnelModalProps {
  t: TranslationContent;
  onClose: () => void;
}

function getFieldIcon(
  key: 'name' | 'organization' | 'department' | 'application' | 'status'
) {
  switch (key) {
    case 'name':
      return <User className="h-3.5 w-3.5 text-[#C5A45A]" />;
    case 'organization':
      return <Shield className="h-3.5 w-3.5 text-[#C5A45A]" />;
    case 'department':
      return <Building2 className="h-3.5 w-3.5 text-[#C5A45A]" />;
    case 'application':
      return <Briefcase className="h-3.5 w-3.5 text-[#C5A45A]" />;
    case 'status':
      return <ClipboardList className="h-3.5 w-3.5 text-[#C5A45A]" />;
  }
}

export function PersonnelModal({ t, onClose }: PersonnelModalProps) {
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
      aria-label={t.personnelModal.title}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 12 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl border border-[#C5A45A]/45 bg-[#1A060B] shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#C5A45A]/25 bg-[#21080E] px-6 py-5">
          <div className="flex items-center gap-3.5">
            <TalonBadge size={44} glow />
            <div>
              <h2 className="font-display text-xl font-bold tracking-[0.14em] text-[#F4F1F2]">
                {t.personnelModal.title}
              </h2>
              <p className="text-[10px] font-semibold tracking-[0.2em] text-[#C5A45A]">
                {t.personnelModal.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex min-h-[38px] items-center gap-1.5 border border-[#C5A45A]/50 bg-[#160509] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#F4F1F2] transition-colors hover:border-[#C5A45A] hover:bg-[#2E0C14] focus-visible:outline-2 focus-visible:outline-[#C5A45A]"
          >
            <X className="h-3.5 w-3.5 text-[#C5A45A]" />
            <span>{t.personnelModal.close}</span>
          </button>
        </div>

        <div className="space-y-3 p-6">
          {t.personnelModal.fields.map((field) => (
            <div
              key={field.key}
              className="flex flex-wrap items-center justify-between gap-3 border border-[#521523]/85 bg-[#21080E] px-4 py-3.5"
            >
              <div className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#C8B5BA]">
                {getFieldIcon(field.key)}
                <span>{field.label}</span>
              </div>
              <span className="text-sm font-semibold text-[#F4F1F2]">
                {field.value}
              </span>
            </div>
          ))}

          <p className="pt-2 text-xs leading-relaxed text-[#C8B5BA]">
            {t.personnelModal.notice}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
