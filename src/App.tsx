import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FileText } from 'lucide-react';
import { Language, TRANSLATIONS } from './data/translations';
import { Header } from './components/Header';
import { EntryGate } from './components/EntryGate';
import { OfficerCharacter } from './components/OfficerCharacter';
import { CurriculumVitaePanel } from './components/CurriculumVitaePanel';
import { StrengthsModal } from './components/StrengthsModal';
import { PersonnelModal } from './components/PersonnelModal';
import { Footer } from './components/Footer';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [hasEntered, setHasEntered] = useState(false);
  const [isCvOpen, setIsCvOpen] = useState(false);
  const [isStrengthsOpen, setIsStrengthsOpen] = useState(false);
  const [isPersonnelOpen, setIsPersonnelOpen] = useState(false);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar'
        ? 'ولاية تالون — طلب الالتحاق بالشرطة | ويليام هنتر'
        : 'State of Talon — Police Officer Recruitment | William Hunter';
  }, [lang]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isCvOpen && !isStrengthsOpen && !isPersonnelOpen) {
        setIsCvOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isCvOpen, isStrengthsOpen, isPersonnelOpen]);

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[#160509] text-[#F4F1F2]">
      {/* Cinematic Dark Crimson Lighting & Geometric Tactical Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-tactical-grid opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_70%_60%_at_72%_42%,rgba(110,16,32,0.42),transparent_70%),radial-gradient(ellipse_55%_55%_at_18%_65%,rgba(36,9,15,0.85),transparent_75%)]"
      />

      <AnimatePresence mode="wait">
        {!hasEntered ? (
          <EntryGate
            key="entry-gate"
            lang={lang}
            t={t.entryGate}
            onChangeLang={setLang}
            onEnter={() => setHasEntered(true)}
          />
        ) : (
          <motion.div
            key="main-portal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex min-h-screen flex-col"
          >
            {/* Thin Gold Architectural Lines */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-x-0 top-[76px] z-0 h-[1px] bg-gradient-to-r from-transparent via-[#C5A45A]/22 to-transparent"
            />

            <Header
              lang={lang}
              t={t.nav}
              onChangeLang={setLang}
              onOpenStrengths={() => setIsStrengthsOpen(true)}
              onOpenPersonnel={() => setIsPersonnelOpen(true)}
              onResetHome={() => setIsCvOpen(false)}
            />

      {/* Main Stage */}
      <main className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 py-8 sm:px-8 lg:py-12">
        <div
          className={`grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-10 ${
            isCvOpen ? 'lg:items-start' : 'lg:items-center'
          }`}
        >
          {/* Applicant Info Column (Visible in Hero Landing State) */}
          <AnimatePresence mode="popLayout">
            {!isCvOpen && (
              <motion.section
                key="hero-applicant-info"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: lang === 'ar' ? 32 : -32 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="order-2 flex flex-col items-start lg:order-1 lg:col-span-6"
              >
                {/* Kicker */}
                <div className="flex items-center gap-3.5">
                  <span className="h-[1px] w-7 bg-[#C5A45A]" aria-hidden="true" />
                  <span className="text-[11px] font-semibold tracking-[0.26em] text-[#C5A45A]">
                    {t.hero.kicker}
                  </span>
                </div>

                {/* Applicant Name */}
                <h1 className="mt-4 font-display text-5xl leading-[0.95] font-bold tracking-[0.04em] text-[#F4F1F2] uppercase sm:text-6xl lg:text-[76px]">
                  <span className="block">{t.hero.firstName}</span>
                  <span className="block">{t.hero.lastName}</span>
                </h1>

                {/* Organization & Application Title */}
                <div className="mt-5 space-y-0.5">
                  <p className="font-display text-sm font-semibold tracking-[0.2em] text-[#C5A45A] sm:text-base">
                    {t.hero.orgTitle}
                  </p>
                  <p className="font-display text-xs font-medium tracking-[0.22em] text-[#C8B5BA] sm:text-sm">
                    {t.hero.roleSubtitle}
                  </p>
                </div>

                {/* Animated Thin Gold Divider */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: lang === 'ar' ? 'right' : 'left' }}
                  className="my-6 h-[1px] w-full max-w-md bg-gradient-to-r from-[#C5A45A]/55 via-[#6B1B2E] to-transparent"
                />

                {/* Personal Details Strip */}
                <div className="grid w-full max-w-lg grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.2em] text-[#C8B5BA]">
                      {t.hero.ageLabel}
                    </p>
                    <p className="mt-1 font-display text-sm font-bold tracking-[0.08em] text-[#F4F1F2] tabular-nums sm:text-base">
                      {t.hero.ageValue}
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.2em] text-[#C8B5BA]">
                      {t.hero.nationLabel}
                    </p>
                    <p className="mt-1 font-display text-sm font-bold tracking-[0.08em] text-[#F4F1F2] sm:text-base">
                      {t.hero.nationValue}
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.2em] text-[#C8B5BA]">
                      {t.hero.tribeLabel}
                    </p>
                    <p className="mt-1 font-display text-sm font-bold tracking-[0.08em] text-[#F4F1F2] sm:text-base">
                      {t.hero.tribeValue}
                    </p>
                  </div>
                </div>

                {/* Applicant Description */}
                <p className="mt-6 max-w-lg text-sm leading-relaxed text-[#C8B5BA] sm:text-[15px]">
                  {t.hero.description}
                </p>

                {/* Primary CTA */}
                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => setIsCvOpen(true)}
                    className="group flex min-h-[46px] items-center gap-3 border border-[#C5A45A] bg-[#21080E]/90 px-6 py-3 text-xs font-semibold tracking-[0.18em] text-[#F4F1F2] transition-all duration-200 hover:bg-[#C5A45A] hover:text-[#160509] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A45A]"
                  >
                    <FileText className="h-4 w-4 text-[#C5A45A] transition-colors group-hover:text-[#160509]" />
                    <span>{t.hero.openCvButton}</span>
                  </button>
                </div>
              </motion.section>
            )}
          </AnimatePresence>

          {/* Interactive Character Column (Moves smoothly to Left in LTR / Right in RTL when CV opens) */}
          <motion.div
            layout
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className={`order-1 flex justify-center ${
              isCvOpen
                ? 'lg:sticky lg:top-8 lg:order-1 lg:col-span-4'
                : 'lg:order-2 lg:col-span-6'
            }`}
          >
            <OfficerCharacter
              isCvOpen={isCvOpen}
              promptText={t.hero.characterPrompt}
              hoverTitle={t.hero.characterHoverTitle}
              hoverSubtitle={t.hero.characterHoverSubtitle}
              compactName={t.hero.compactName}
              compactRole={t.hero.compactRole}
              onClick={() => setIsCvOpen((prev) => !prev)}
            />
          </motion.div>

          {/* Slide-In Curriculum Vitae Panel */}
          <AnimatePresence>
            {isCvOpen && (
              <div className="order-2 lg:order-2 lg:col-span-8">
                <CurriculumVitaePanel
                  lang={lang}
                  t={t}
                  onChangeLang={setLang}
                  onClose={() => setIsCvOpen(false)}
                />
              </div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <Footer t={t.footer} />

      {/* Modals */}
      <AnimatePresence>
        {isStrengthsOpen && (
          <StrengthsModal
            t={t}
            onClose={() => setIsStrengthsOpen(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isPersonnelOpen && (
          <PersonnelModal
            t={t}
            onClose={() => setIsPersonnelOpen(false)}
          />
        )}
      </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
