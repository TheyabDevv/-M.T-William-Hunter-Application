import { motion } from 'motion/react';
import {
  Briefcase,
  Building2,
  Calendar,
  Globe,
  User,
  Users,
  X,
} from 'lucide-react';
import { Language, TranslationContent } from '../data/translations';
import { TalonBadge } from './TalonBadge';
import { StrengthIcon } from './StrengthIcon';

interface CurriculumVitaePanelProps {
  lang: Language;
  t: TranslationContent;
  onChangeLang: (lang: Language) => void;
  onClose: () => void;
}

function SectionHeading({ title }: { title: string }) {
  const parts = title.split('—');
  const index = parts[0]?.trim() ?? '';
  const label = parts[1]?.trim() ?? title;

  return (
    <div className="mb-5 flex items-center gap-3.5">
      <span className="font-display text-xs font-bold tracking-[0.18em] text-[#C5A45A] tabular-nums">
        {index}
      </span>
      <span className="h-[1px] w-4 bg-[#C5A45A]/60" aria-hidden="true" />
      <h2 className="font-display text-sm font-bold tracking-[0.18em] text-[#F4F1F2] uppercase sm:text-base">
        {label}
      </h2>
      <div className="h-[1px] flex-1 bg-gradient-to-r from-[#C5A45A]/45 via-[#6B1B2E]/55 to-transparent" />
    </div>
  );
}

export function CurriculumVitaePanel({
  lang,
  t,
  onChangeLang,
  onClose,
}: CurriculumVitaePanelProps) {
  const cv = t.cv;
  const isRtl = lang === 'ar';

  return (
    <motion.aside
      initial={{ opacity: 0, x: isRtl ? -56 : 56 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: isRtl ? -56 : 56 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      aria-label={cv.headerTitle}
      className="relative w-full border border-[#C5A45A]/30 bg-[#1A060B]/95 shadow-[0_24px_64px_rgba(0,0,0,0.7)] backdrop-blur-md"
    >
      {/* CV Header */}
      <div className="border-b border-[#C5A45A]/35 bg-[#21080E]/92 px-5 py-5 sm:px-8 sm:py-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <TalonBadge size={52} glow />
            <div>
              <p className="text-[10px] font-semibold tracking-[0.22em] text-[#C5A45A]">
                {cv.headerDepartment}
              </p>
              <h1 className="font-display text-2xl font-bold tracking-[0.12em] text-[#F4F1F2] sm:text-3xl">
                {cv.headerTitle}
              </h1>
              <p className="mt-0.5 text-[11px] font-semibold tracking-[0.18em] text-[#C8B5BA]">
                {cv.headerSubtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div
              role="group"
              aria-label="CV Language"
              className="flex items-center border border-[#C5A45A]/45 bg-[#160509]"
            >
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                className={`min-h-[36px] px-3 py-1.5 text-[11px] font-semibold tracking-[0.14em] whitespace-nowrap transition-colors ${
                  lang === 'en'
                    ? 'bg-[#C5A45A] text-[#160509]'
                    : 'text-[#C8B5BA] hover:text-[#F4F1F2]'
                }`}
              >
                {t.nav.english}
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('ar')}
                className={`min-h-[36px] px-3 py-1.5 text-[12px] font-semibold whitespace-nowrap transition-colors ${
                  lang === 'ar'
                    ? 'bg-[#C5A45A] text-[#160509]'
                    : 'text-[#C8B5BA] hover:text-[#F4F1F2]'
                }`}
              >
                {t.nav.arabic}
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="flex min-h-[36px] items-center gap-1.5 border border-[#C5A45A]/50 bg-[#160509] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#F4F1F2] whitespace-nowrap transition-colors hover:border-[#C5A45A] hover:bg-[#2E0C14] focus-visible:outline-2 focus-visible:outline-[#C5A45A]"
            >
              <X className="h-3.5 w-3.5 text-[#C5A45A]" />
              <span>{cv.close}</span>
            </button>
          </div>
        </div>
      </div>

      {/* CV Sections Container */}
      <div className="space-y-9 px-5 py-7 sm:px-8 sm:py-8">
        {/* 01 — PERSONAL DETAILS */}
        <section>
          <SectionHeading title={cv.sections.personalDetails} />
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div className="border border-[#521523]/85 bg-[#21080E] p-4">
              <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.18em] text-[#C8B5BA]">
                <User className="h-3.5 w-3.5 text-[#C5A45A]" />
                <span>{cv.personal.fullNameLabel}</span>
              </div>
              <p className="mt-2 text-sm font-semibold text-[#F4F1F2] sm:text-base">
                {cv.personal.fullNameValue}
              </p>
            </div>

            <div className="border border-[#521523]/85 bg-[#21080E] p-4">
              <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.18em] text-[#C8B5BA]">
                <Calendar className="h-3.5 w-3.5 text-[#C5A45A]" />
                <span>{cv.personal.ageLabel}</span>
              </div>
              <p className="mt-2 text-sm font-semibold text-[#F4F1F2] tabular-nums sm:text-base">
                {cv.personal.ageValue}
              </p>
            </div>

            <div className="border border-[#521523]/85 bg-[#21080E] p-4">
              <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.18em] text-[#C8B5BA]">
                <Globe className="h-3.5 w-3.5 text-[#C5A45A]" />
                <span>{cv.personal.nationLabel}</span>
              </div>
              <p className="mt-2 text-sm font-semibold text-[#F4F1F2] sm:text-base">
                {cv.personal.nationValue}
              </p>
            </div>

            <div className="border border-[#521523]/85 bg-[#21080E] p-4">
              <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.18em] text-[#C8B5BA]">
                <Users className="h-3.5 w-3.5 text-[#C5A45A]" />
                <span>{cv.personal.tribeLabel}</span>
              </div>
              <p className="mt-2 text-sm font-semibold text-[#F4F1F2] sm:text-base">
                {cv.personal.tribeValue}
              </p>
            </div>

            <div className="border border-[#521523]/85 bg-[#21080E] p-4">
              <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.18em] text-[#C8B5BA]">
                <Building2 className="h-3.5 w-3.5 text-[#C5A45A]" />
                <span>{cv.personal.orgLabel}</span>
              </div>
              <p className="mt-2 text-sm font-semibold text-[#F4F1F2] sm:text-base">
                {cv.personal.orgValue}
              </p>
            </div>

            <div className="border border-[#521523]/85 bg-[#21080E] p-4">
              <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.18em] text-[#C8B5BA]">
                <Briefcase className="h-3.5 w-3.5 text-[#C5A45A]" />
                <span>{cv.personal.positionLabel}</span>
              </div>
              <p className="mt-2 text-sm font-semibold text-[#F4F1F2] sm:text-base">
                {cv.personal.positionValue}
              </p>
            </div>
          </div>
        </section>

        {/* 02 — PROFESSIONAL PROFILE */}
        <section>
          <SectionHeading title={cv.sections.professionalProfile} />
          <div className="space-y-3.5 border border-[#521523]/85 bg-[#21080E] p-5 sm:p-6">
            {cv.profileParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-sm leading-relaxed text-[#E8DCE0] sm:text-[15px]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        {/* 03 — PROFESSIONAL EXPERIENCE */}
        <section>
          <SectionHeading title={cv.sections.professionalExperience} />
          <div className="border border-[#521523]/85 bg-[#21080E] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#521523]/70 pb-3.5">
              <span className="text-[11px] font-semibold tracking-[0.18em] text-[#C5A45A]">
                {cv.experience.statusLabel}
              </span>
              <span className="text-sm font-semibold text-[#F4F1F2]">
                {cv.experience.statusValue}
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#C8B5BA] sm:text-[15px]">
              {cv.experience.description}
            </p>
          </div>
        </section>

        {/* 04 — CORE STRENGTHS */}
        <section>
          <SectionHeading title={cv.sections.coreStrengths} />
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 xl:grid-cols-3">
            {cv.strengths.map((item) => (
              <div
                key={item.num}
                className="group flex flex-col border border-[#521523]/85 bg-[#21080E] p-4 transition-colors duration-200 hover:border-[#C5A45A]/65 hover:bg-[#2E0C14]"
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
        </section>

        {/* 05 — APPLICATION STATEMENT */}
        <section>
          <SectionHeading title={cv.sections.applicationStatement} />
          <div className="border border-[#521523]/85 bg-[#21080E] p-5 sm:p-6">
            <div className="space-y-3">
              {cv.statement.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm leading-relaxed text-[#E8DCE0] sm:text-[15px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#521523]/75 pt-5 sm:grid-cols-2">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.18em] text-[#C5A45A]">
                  {cv.statement.applicantLabel}
                </p>
                <p className="mt-1 font-display text-base font-bold tracking-[0.1em] text-[#F4F1F2]">
                  {cv.statement.applicantValue}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold tracking-[0.18em] text-[#C5A45A]">
                  {cv.statement.applyingForLabel}
                </p>
                <p className="mt-1 font-display text-base font-bold tracking-[0.1em] text-[#F4F1F2]">
                  {cv.statement.applyingForValue}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 06 — APPLICANT DECLARATION */}
        <section>
          <SectionHeading title={cv.sections.applicantDeclaration} />
          <div className="border border-[#521523]/85 bg-[#21080E] p-5 sm:p-6">
            <p className="text-sm leading-relaxed text-[#E8DCE0] sm:text-[15px]">
              {cv.declaration.text}
            </p>

            <div className="mt-7 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p
                  className={`text-2xl text-[#F4F1F2] sm:text-3xl ${
                    lang === 'en' ? 'font-signature italic' : 'font-bold'
                  }`}
                >
                  {cv.declaration.signatureName}
                </p>
                <div className="mt-2 h-[1px] w-52 bg-[#C5A45A]/80" />
                <p className="mt-2 text-[10px] font-semibold tracking-[0.18em] text-[#C5A45A]">
                  {cv.declaration.signatureLabel}
                </p>
              </div>

              <div className="flex flex-col items-center gap-1.5">
                <TalonBadge size={52} glow />
                <span className="text-[10px] font-semibold tracking-[0.16em] text-[#C8B5BA]">
                  {cv.declaration.sealLabel}
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </motion.aside>
  );
}
