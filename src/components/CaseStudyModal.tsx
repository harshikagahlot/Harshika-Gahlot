import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, FileText, X } from 'lucide-react';
import type { SpotifyCardDetail } from '../data/portfolioData';
import { startSmoothScroll, stopSmoothScroll } from '../utils/scroll';

interface CaseStudyModalProps {
  card: SpotifyCardDetail | null;
  currentIndex: number;
  totalCount: number;
  onClose: () => void;
  onSelectOffset: (delta: number) => void;
}

const EASE_CALM = [0.22, 1, 0.36, 1] as const;

export function CaseStudyModal({
  card,
  currentIndex,
  totalCount,
  onClose,
  onSelectOffset,
}: CaseStudyModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!card) return;
    stopSmoothScroll();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onSelectOffset(1);
      if (e.key === 'ArrowLeft') onSelectOffset(-1);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      startSmoothScroll();
    };
  }, [card, onClose, onSelectOffset]);

  return (
    <AnimatePresence>
      {card && (
        <motion.div
          key="case-study-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: EASE_CALM }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A181F]/55 backdrop-blur-[3px] p-4 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            key="case-study-panel"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.982 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.985 }}
            transition={{ duration: 0.24, ease: EASE_CALM }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[88vh] bg-white border border-[#E6E3EC] rounded-2xl flex flex-col overflow-hidden shadow-[0_28px_60px_-24px_rgba(26,24,31,0.32)]"
          >
            {/* Modal Header */}
            <div className="px-6 sm:px-8 py-5 bg-[#F6F2FB] border-b border-[#E6E3EC] flex items-center justify-between gap-4 shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="group inline-flex items-center gap-2 text-xs font-medium text-[#3B1954] hover:text-[#1A181F] transition-colors cursor-pointer min-h-[36px]"
              >
                <ArrowLeft
                  className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
                <span>Back to Spotify cards</span>
              </button>

              <div className="flex items-center gap-3">
                <span className="text-xs tabular-nums text-[#595463]">
                  {String(currentIndex + 1).padStart(2, '0')} / {String(totalCount).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study detail"
                  className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg border border-[#E6E3EC] bg-white text-[#1A181F] hover:bg-[#EBE3F7] transition-colors cursor-pointer active:scale-95"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Scrollable Modal Body with Smooth Stage Crossfade */}
            <div data-lenis-prevent className="px-6 sm:px-8 py-7 overflow-y-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={card.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: EASE_CALM }}
                  className="space-y-6"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#7348A8] tabular-nums tracking-wider uppercase">
                      {card.number} / {card.stageLabel} · Independent Spotify Case Study
                    </p>
                    <h3
                      id="case-modal-title"
                      className="mt-1.5 font-heading font-bold text-2xl sm:text-3xl text-[#1A181F] leading-tight"
                    >
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#595463]">
                      {card.shortDescription}
                    </p>

                    {card.resourceLinks && card.resourceLinks.length > 0 && (
                      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
                        {card.resourceLinks.map((resource, idx) => (
                          <span key={resource.url} className="inline-flex items-center gap-3">
                            {idx > 0 && (
                              <span aria-hidden="true" className="text-[#DCD0EE] select-none">
                                ·
                              </span>
                            )}
                            <a
                              href={resource.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-medium text-[#3B1954] hover:text-[#2A103D] underline underline-offset-4 decoration-[#DCD0EE] hover:decoration-[#3B1954] transition-colors whitespace-nowrap"
                            >
                              {resource.label}
                            </a>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="divide-y divide-[#E6E3EC] border-t border-[#E6E3EC]">
                    {card.sections.map((section) => (
                      <div key={section.heading} className="py-4 space-y-2">
                        <h4 className="text-xs font-semibold text-[#3B1954] uppercase tracking-wider">
                          {section.heading}
                        </h4>

                        {section.paragraphs?.map((paragraph, idx) => (
                          <p key={idx} className="text-[15px] leading-[1.7] text-[#1A181F]">
                            {paragraph}
                          </p>
                        ))}

                        {section.bullets && section.bullets.length > 0 && (
                          <ul className="space-y-1.5 text-[15px] leading-[1.7] text-[#1A181F]">
                            {section.bullets.map((bullet, idx) => (
                              <li key={idx} className="flex items-start gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className="text-[#7348A8] font-semibold mt-0.5 shrink-0"
                                >
                                  —
                                </span>
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {section.comparisonTable && (
                          <div className="mt-3 rounded-xl border border-[#E6E3EC] overflow-hidden">
                            <table className="w-full text-left border-collapse">
                              <thead>
                                <tr className="bg-[#F6F2FB] border-b border-[#E6E3EC]">
                                  <th
                                    scope="col"
                                    className="w-1/2 px-3.5 py-2.5 text-xs font-semibold text-[#3B1954] align-top"
                                  >
                                    {section.comparisonTable.leftHeader}
                                  </th>
                                  <th
                                    scope="col"
                                    className="w-1/2 px-3.5 py-2.5 text-xs font-semibold text-[#3B1954] border-l border-[#E6E3EC] align-top"
                                  >
                                    {section.comparisonTable.rightHeader}
                                  </th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[#E6E3EC]">
                                {section.comparisonTable.rows.map((row, idx) => (
                                  <tr key={idx} className="bg-white">
                                    <td className="px-3.5 py-3 text-[13.5px] sm:text-sm leading-[1.6] text-[#1A181F] align-top">
                                      {row.left}
                                    </td>
                                    <td className="px-3.5 py-3 text-[13.5px] sm:text-sm leading-[1.6] text-[#595463] border-l border-[#E6E3EC] align-top">
                                      {row.right}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}

                        {section.numberedItems && section.numberedItems.length > 0 && (
                          <ol className="space-y-2.5 text-[15px] leading-[1.7] text-[#1A181F]">
                            {section.numberedItems.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2.5">
                                <span className="text-xs font-semibold tabular-nums text-[#7348A8] mt-1 shrink-0">
                                  {idx + 1}.
                                </span>
                                <span>
                                  <strong className="font-semibold text-[#1A181F]">
                                    {item.label}
                                  </strong>{' '}
                                  {item.text}
                                </span>
                              </li>
                            ))}
                          </ol>
                        )}

                        {section.trailingParagraphs?.map((paragraph, idx) => (
                          <p
                            key={`trailing-${idx}`}
                            className="pt-1 text-[14px] leading-[1.7] text-[#595463]"
                          >
                            {paragraph}
                          </p>
                        ))}

                        {section.emphasisCallout && (
                          <div className="mt-1 rounded-xl bg-[#F6F2FB] border border-[#DCD0EE] border-l-4 border-l-[#3B1954] px-4 py-3.5 sm:px-5 sm:py-4">
                            <p className="font-heading font-bold text-[15.5px] sm:text-base leading-[1.55] text-[#3B1954]">
                              {section.emphasisCallout}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Dedicated Notion Link / Slot */}
                  <div className="bg-[#F6F2FB] border border-[#EBE3F7] rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-start gap-2.5 text-xs text-[#595463] leading-relaxed">
                      <FileText className="w-4 h-4 text-[#3B1954] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{card.notionNote}</span>
                    </div>

                    {card.notionUrl ? (
                      <a
                        href={card.notionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-[#3B1954] hover:text-[#2A103D] underline underline-offset-4 decoration-[#DCD0EE] hover:decoration-[#3B1954] transition-colors shrink-0"
                      >
                        {card.notionLinkLabel ?? 'Explore the detailed research →'}
                      </a>
                    ) : (
                      <span
                        aria-disabled="true"
                        title="Notion section link pending"
                        className="text-xs font-medium text-[#595463]/75 shrink-0"
                      >
                        {card.notionLinkLabel ?? 'Explore the detailed research →'}
                      </span>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Footer Controls */}
            <div className="px-6 sm:px-8 py-4 bg-[#F6F2FB] border-t border-[#E6E3EC] flex items-center justify-between gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onSelectOffset(-1)}
                className="group inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-white border border-[#E6E3EC] rounded-lg text-[#1A181F] hover:border-[#9B72CF] transition-all duration-200 active:scale-[0.97] min-h-[38px] cursor-pointer"
              >
                <ArrowLeft
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
                <span>Previous</span>
              </button>

              <button
                type="button"
                onClick={() => onSelectOffset(1)}
                className="group inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#3B1954] text-white rounded-lg hover:bg-[#2A103D] transition-all duration-200 active:scale-[0.97] min-h-[38px] cursor-pointer"
              >
                <span>Next stage</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
