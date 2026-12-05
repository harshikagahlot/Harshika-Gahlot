import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import type { CuriosityItem } from '../data/portfolioData';
import { startSmoothScroll, stopSmoothScroll } from '../utils/scroll';

interface ProjectModalProps {
  item: CuriosityItem | null;
  onClose: () => void;
}

const EASE_CALM = [0.22, 1, 0.36, 1] as const;

export function ProjectModal({ item, onClose }: ProjectModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!item) return;
    stopSmoothScroll();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      startSmoothScroll();
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="project-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="curiosity-modal-title"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: EASE_CALM }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A181F]/55 backdrop-blur-[3px] p-4 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            key={item.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.982 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.985 }}
            transition={{ duration: 0.24, ease: EASE_CALM }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl max-h-[88vh] bg-white border border-[#E6E3EC] rounded-2xl flex flex-col overflow-hidden shadow-[0_28px_60px_-24px_rgba(26,24,31,0.32)]"
          >
            <div className="px-6 py-5 bg-[#F6F2FB] border-b border-[#E6E3EC] flex items-start justify-between gap-4 shrink-0">
              <div>
                <p className="text-xs font-semibold text-[#7348A8] uppercase tracking-wider">
                  {item.category} · {item.subtitle}
                </p>
                <h3
                  id="curiosity-modal-title"
                  className="mt-1 font-heading font-bold text-xl sm:text-2xl text-[#1A181F]"
                >
                  {item.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close detail view"
                className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg border border-[#E6E3EC] bg-white text-[#1A181F] hover:bg-[#EBE3F7] transition-colors cursor-pointer active:scale-95 shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div data-lenis-prevent className="p-6 space-y-5 overflow-y-auto">
              {item.details && (
                <>
                  <div className="space-y-1.5">
                    <h4 className="text-xs font-semibold text-[#3B1954] uppercase tracking-wider">
                      Overview
                    </h4>
                    <p className="text-sm leading-[1.7] text-[#1A181F]">
                      {item.details.whatItDoes}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E6E3EC] space-y-1.5">
                    <h4 className="text-xs font-semibold text-[#3B1954] uppercase tracking-wider">
                      What I explored &amp; learned
                    </h4>
                    <p className="text-sm leading-[1.7] text-[#595463]">
                      {item.details.whatILearned}
                    </p>
                  </div>

                  {item.featuredArticles && item.featuredArticles.length > 0 && (
                    <div className="pt-4 border-t border-[#E6E3EC] space-y-2.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="text-xs font-semibold text-[#3B1954] uppercase tracking-wider">
                          Featured Articles
                        </h4>
                        {item.cardStat && (
                          <p className="text-xs text-[#595463]">
                            <span className="font-heading font-semibold text-[#3B1954] tabular-nums">
                              {item.cardStat.value}
                            </span>{' '}
                            {item.cardStat.label}
                          </p>
                        )}
                      </div>
                      <div className="space-y-2">
                        {item.featuredArticles.map((article) => (
                          <a
                            key={article.url}
                            href={article.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-[#F6F2FB] border border-[#E6E3EC] hover:border-[#9B72CF] transition-colors"
                          >
                            <div className="min-w-0 flex items-center gap-2.5">
                              <span className="px-2 py-0.5 rounded bg-[#3B1954] text-white text-[11px] font-semibold shrink-0">
                                {article.badge}
                              </span>
                              <span className="text-xs sm:text-[13px] font-medium text-[#1A181F] truncate">
                                {article.title}
                              </span>
                            </div>
                            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#3B1954] group-hover:underline underline-offset-2 shrink-0">
                              <span>{article.ctaLabel}</span>
                              <ArrowUpRight
                                className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                aria-hidden="true"
                              />
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {item.details.considerations.length > 0 && (
                    <div className="pt-4 border-t border-[#E6E3EC] space-y-2">
                      <h4 className="text-xs font-semibold text-[#3B1954] uppercase tracking-wider">
                        Notes &amp; Considerations
                      </h4>
                      <ul className="space-y-1.5 text-xs leading-relaxed text-[#595463]">
                        {item.details.considerations.map((note, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span aria-hidden="true" className="text-[#9B72CF]">—</span>
                            <span>{note}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              )}

              <div className="pt-4 border-t border-[#E6E3EC] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  {item.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#3B1954] text-white rounded-lg hover:bg-[#2A103D] transition-all duration-200 active:scale-[0.97] min-h-[38px]"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-medium border border-[#E6E3EC] rounded-lg text-[#1A181F] hover:bg-[#F6F2FB] transition-colors active:scale-[0.97] min-h-[38px] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
