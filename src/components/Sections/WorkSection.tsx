import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, MonitorPlay } from 'lucide-react';
import {
  SPOTIFY_CASE_TITLE,
  SPOTIFY_LEAD_STATEMENT,
  SPOTIFY_INTRO_PARAGRAPHS,
  SPOTIFY_HYPOTHESIS,
  SPOTIFY_UNEXPECTED_TURN,
  SPOTIFY_PRIMARY_METRIC,
  SPOTIFY_PROJECT_LINKS,
  SPOTIFY_CASE_CARDS,
  type SpotifyCardDetail,
} from '../../data/portfolioData';
import { CaseStudyModal } from '../CaseStudyModal';

const STICKY_TOPS = [
  'lg:top-24',
  'lg:top-[104px]',
  'lg:top-[112px]',
  'lg:top-[120px]',
  'lg:top-[128px]',
  'lg:top-[136px]',
  'lg:top-[144px]',
  'lg:top-[152px]',
];

const Z_INDICES = [
  'lg:z-10',
  'lg:z-20',
  'lg:z-30',
  'lg:z-40',
  'lg:z-[45]',
  'lg:z-[46]',
  'lg:z-[47]',
  'lg:z-[48]',
];

const EASE_CALM = [0.22, 1, 0.36, 1] as const;

function FigmaMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M8.75 2.25H12v6.5H8.75a3.25 3.25 0 0 1 0-6.5Z" />
      <path d="M12 2.25h3.25a3.25 3.25 0 1 1 0 6.5H12V2.25Z" />
      <path d="M8.75 8.75H12v6.5H8.75a3.25 3.25 0 0 1 0-6.5Z" />
      <circle cx="15.25" cy="12" r="3.25" />
      <path d="M8.75 15.25H12v3.25a3.25 3.25 0 1 1-3.25-3.25Z" />
    </svg>
  );
}

export function WorkSection() {
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const selectedIndex = SPOTIFY_CASE_CARDS.findIndex(
    (card) => card.id === selectedCardId
  );
  const selectedCard: SpotifyCardDetail | null =
    selectedIndex >= 0 ? SPOTIFY_CASE_CARDS[selectedIndex] : null;

  const handleSelectOffset = (delta: number) => {
    if (selectedIndex < 0) return;
    const nextIdx =
      (selectedIndex + delta + SPOTIFY_CASE_CARDS.length) %
      SPOTIFY_CASE_CARDS.length;
    setSelectedCardId(SPOTIFY_CASE_CARDS[nextIdx].id);
  };

  const getCardStyle = (tone: SpotifyCardDetail['tone']) => {
    switch (tone) {
      case 'plum':
        return {
          container:
            'bg-[#3B1954] border-[#3B1954] text-white shadow-[0_22px_45px_-24px_rgba(26,24,31,0.48)] hover:bg-[#2A103D] hover:shadow-[0_28px_52px_-22px_rgba(26,24,31,0.56)]',
          number: 'text-[#EBE3F7]',
          title: 'text-white',
          desc: 'text-[#EBE3F7]',
          iconWrap: 'bg-[#4E246E] text-white',
        };
      case 'softPurple':
        return {
          container:
            'bg-[#7348A8] border-[#663E98] text-white shadow-[0_18px_40px_-24px_rgba(59,25,84,0.36)] hover:bg-[#643B96] hover:shadow-[0_24px_48px_-22px_rgba(59,25,84,0.44)]',
          number: 'text-[#EBE3F7]',
          title: 'text-white',
          desc: 'text-white/95',
          iconWrap: 'bg-white/20 text-white',
        };
      case 'light':
        return {
          container:
            'bg-[#EBE3F7] border-[#DCD0EE] text-[#1A181F] shadow-[0_16px_34px_-24px_rgba(59,25,84,0.22)] hover:border-[#9B72CF] hover:shadow-[0_22px_44px_-22px_rgba(59,25,84,0.3)]',
          number: 'text-[#3B1954]',
          title: 'text-[#1A181F]',
          desc: 'text-[#595463]',
          iconWrap: 'bg-white text-[#3B1954]',
        };
      default:
        return {
          container:
            'bg-[#F6F2FB] border-[#E6E3EC] text-[#1A181F] shadow-[0_14px_30px_-24px_rgba(26,24,31,0.18)] hover:border-[#9B72CF] hover:shadow-[0_22px_42px_-22px_rgba(59,25,84,0.24)]',
          number: 'text-[#7348A8]',
          title: 'text-[#1A181F]',
          desc: 'text-[#595463]',
          iconWrap: 'bg-white text-[#3B1954]',
        };
    }
  };

  return (
    <section
      id="work"
      aria-labelledby="work-statement-heading"
      className="bg-white py-24 sm:py-32 lg:py-36 border-b border-[#E6E3EC]"
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left Sticky Column: Problem Statement & Core Product Thinking */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_CALM }}
            className="lg:col-span-5 lg:sticky lg:top-24 space-y-4 max-w-[460px]"
          >
            <p className="text-xs font-semibold text-[#7348A8] uppercase tracking-wider">
              INDEPENDENT CASE STUDY · SPOTIFY
            </p>

            <div className="leading-[1.2]">
              <h2
                id="work-statement-heading"
                className="inline font-heading font-bold text-2xl sm:text-[1.75rem] lg:text-[1.95rem] leading-[1.2] tracking-[-0.02em] text-[#1A181F]"
              >
                {SPOTIFY_CASE_TITLE}
              </h2>

              <nav
                aria-label="Explore the project"
                className="inline-flex items-center gap-2 ml-2.5 align-middle -translate-y-[2px]"
              >
                {SPOTIFY_PROJECT_LINKS.map((resource) => {
                  const isFigma = resource.label.toLowerCase().includes('figma');
                  return (
                    <a
                      key={resource.url}
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${resource.label} (opens in a new tab)`}
                      className="relative group inline-flex items-center gap-1 px-2.5 h-8 rounded-full bg-[#EBE3F7] border border-[#DCD0EE] hover:bg-[#3B1954] hover:border-[#3B1954] text-[#3B1954] hover:text-white transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B1954]"
                    >
                      {isFigma ? (
                        <FigmaMark className="w-3.5 h-3.5 shrink-0" />
                      ) : (
                        <MonitorPlay className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      )}
                      <ArrowUpRight
                        className="w-3 h-3 opacity-80 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                      <span
                        role="tooltip"
                        className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-full mb-2 px-2.5 py-1 rounded-md bg-[#1A181F] text-white text-[11px] font-medium whitespace-nowrap shadow-md opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-150 z-30"
                      >
                        {resource.label}
                      </span>
                    </a>
                  );
                })}
              </nav>
            </div>

            <p className="text-[15px] font-semibold leading-[1.55] text-[#1A181F]">
              {SPOTIFY_LEAD_STATEMENT}
            </p>

            <div className="space-y-2.5 text-[14px] leading-[1.65] text-[#595463]">
              {SPOTIFY_INTRO_PARAGRAPHS.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-[#E6E3EC] space-y-3.5">
              <div>
                <h3 className="text-xs font-semibold text-[#3B1954] uppercase tracking-wider">
                  THE INITIAL HYPOTHESIS
                </h3>
                <p className="mt-1 text-[13.5px] leading-[1.62] text-[#1A181F]">
                  {SPOTIFY_HYPOTHESIS}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-[#3B1954] uppercase tracking-wider">
                  THE UNEXPECTED TURN
                </h3>
                <p className="mt-1 text-[13.5px] leading-[1.62] text-[#1A181F]">
                  {SPOTIFY_UNEXPECTED_TURN}
                </p>
              </div>

              <div className="pt-0.5">
                <p className="text-xs leading-[1.55] text-[#595463]">
                  <strong className="font-semibold text-[#1A181F]">
                    Proposed success metric:
                  </strong>{' '}
                  {SPOTIFY_PRIMARY_METRIC}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Slimmer Uniform Cards Stacked at Alternating Left/Right Angles */}
          <div className="lg:col-span-6 lg:col-start-7 flex flex-col items-start lg:items-end space-y-8 lg:space-y-12 lg:pr-4 lg:pb-20">
            {SPOTIFY_CASE_CARDS.map((card, idx) => {
              const style = getCardStyle(card.tone);
              const stickyClass = isDesktop ? `lg:sticky ${STICKY_TOPS[idx]}` : '';
              const zClass = Z_INDICES[idx];
              const tiltDeg = idx % 2 === 0 ? -1.5 : 1.5;

              return (
                <div
                  key={card.id}
                  className={`w-full max-w-[420px] ${stickyClass} ${zClass}`}
                >
                  <motion.button
                    type="button"
                    onClick={() => setSelectedCardId(card.id)}
                    initial={
                      prefersReducedMotion
                        ? { rotate: tiltDeg }
                        : { opacity: 0, y: 20, rotate: tiltDeg }
                    }
                    whileInView={
                      prefersReducedMotion
                        ? { rotate: tiltDeg }
                        : { opacity: 1, y: 0, rotate: tiltDeg }
                    }
                    whileHover={
                      prefersReducedMotion
                        ? undefined
                        : {
                            y: -5,
                            rotate: tiltDeg * 0.4,
                            transition: { type: 'spring', stiffness: 320, damping: 24 },
                          }
                    }
                    whileTap={
                      prefersReducedMotion
                        ? undefined
                        : { scale: 0.99 }
                    }
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.42, ease: EASE_CALM }}
                    className={`group w-full min-h-[172px] sm:h-[184px] text-left rounded-2xl border p-4 sm:px-5 sm:py-4 flex flex-col justify-between cursor-pointer transition-[background-color,border-color,box-shadow,color] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B1954] ${style.container}`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span
                        className={`text-xs font-semibold tabular-nums tracking-wider ${style.number}`}
                      >
                        {card.number} / {card.stageLabel}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${style.iconWrap}`}
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3
                        className={`font-heading font-semibold text-[17px] sm:text-lg leading-snug ${style.title}`}
                      >
                        {card.title}
                      </h3>
                      <p className={`text-[13px] leading-[1.55] line-clamp-3 ${style.desc}`}>
                        {card.shortDescription}
                      </p>
                    </div>
                  </motion.button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Focused Overlay Modal preserving homepage scroll position */}
      <CaseStudyModal
        card={selectedCard}
        currentIndex={selectedIndex}
        totalCount={SPOTIFY_CASE_CARDS.length}
        onClose={() => setSelectedCardId(null)}
        onSelectOffset={handleSelectOffset}
      />
    </section>
  );
}
