import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { CURIOSITY_ITEMS, type CuriosityItem } from '../../data/portfolioData';
import { ProjectModal } from '../ProjectModal';
import { scrollToSection } from '../../utils/scroll';

const STICKY_TOPS = [
  'lg:top-24',
  'lg:top-[106px]',
  'lg:top-[116px]',
  'lg:top-[126px]',
  'lg:top-[136px]',
];

const Z_INDICES = ['lg:z-10', 'lg:z-20', 'lg:z-30', 'lg:z-40', 'lg:z-[45]'];

const EASE_CALM = [0.22, 1, 0.36, 1] as const;

const CARD_TONES = [
  {
    container:
      'bg-white border-[#E6E3EC] text-[#1A181F] shadow-[0_14px_32px_-24px_rgba(26,24,31,0.18)] hover:border-[#9B72CF] hover:shadow-[0_22px_42px_-22px_rgba(59,25,84,0.24)]',
    meta: 'text-[#7348A8]',
    title: 'text-[#1A181F]',
    desc: 'text-[#595463]',
    link: 'bg-[#F6F2FB] border-[#E6E3EC] text-[#3B1954] hover:bg-[#3B1954] hover:text-white',
    detailBtn: 'bg-[#F6F2FB] text-[#3B1954]',
    featuredRow:
      'bg-[#F6F2FB] border-[#E6E3EC] hover:border-[#9B72CF] text-[#1A181F]',
    featuredBadge: 'bg-[#3B1954] text-white',
    featuredCta: 'text-[#3B1954]',
    statRow: 'bg-[#F6F2FB] border-[#E6E3EC] text-[#595463]',
    statValue: 'text-[#3B1954]',
  },
  {
    container:
      'bg-[#EBE3F7] border-[#DCD0EE] text-[#1A181F] shadow-[0_16px_36px_-24px_rgba(59,25,84,0.22)] hover:border-[#9B72CF] hover:shadow-[0_24px_44px_-22px_rgba(59,25,84,0.3)]',
    meta: 'text-[#3B1954]',
    title: 'text-[#1A181F]',
    desc: 'text-[#595463]',
    link: 'bg-white border-[#DCD0EE] text-[#3B1954] hover:bg-[#3B1954] hover:text-white',
    detailBtn: 'bg-white text-[#3B1954]',
    featuredRow:
      'bg-white/80 border-[#DCD0EE] hover:border-[#9B72CF] hover:bg-white text-[#1A181F]',
    featuredBadge: 'bg-[#3B1954] text-white',
    featuredCta: 'text-[#3B1954]',
    statRow: 'bg-white/80 border-[#DCD0EE] text-[#595463]',
    statValue: 'text-[#3B1954]',
  },
  {
    container:
      'bg-[#7348A8] border-[#663E98] text-white shadow-[0_18px_40px_-24px_rgba(59,25,84,0.36)] hover:bg-[#643B96] hover:shadow-[0_24px_48px_-22px_rgba(59,25,84,0.44)]',
    meta: 'text-[#EBE3F7]',
    title: 'text-white',
    desc: 'text-white/95',
    link: 'bg-white border-white text-[#3B1954] hover:bg-[#EBE3F7]',
    detailBtn: 'bg-white/20 text-white',
    featuredRow:
      'bg-white/12 border-white/20 hover:bg-white/20 hover:border-white/40 text-white',
    featuredBadge: 'bg-white text-[#3B1954]',
    featuredCta: 'text-[#EBE3F7]',
    statRow: 'bg-white/12 border-white/20 text-white/90',
    statValue: 'text-white',
  },
  {
    container:
      'bg-[#3B1954] border-[#3B1954] text-white shadow-[0_22px_45px_-24px_rgba(26,24,31,0.48)] hover:bg-[#2A103D] hover:shadow-[0_28px_52px_-22px_rgba(26,24,31,0.56)]',
    meta: 'text-[#EBE3F7]',
    title: 'text-white',
    desc: 'text-[#EBE3F7]',
    link: 'bg-white border-white text-[#3B1954] hover:bg-[#EBE3F7]',
    detailBtn: 'bg-[#4E246E] text-white',
    featuredRow:
      'bg-white/10 border-white/20 hover:bg-white/18 text-white',
    featuredBadge: 'bg-white text-[#3B1954]',
    featuredCta: 'text-[#EBE3F7]',
    statRow: 'bg-white/10 border-white/20 text-[#EBE3F7]',
    statValue: 'text-white',
  },
  {
    container:
      'bg-white border-[#E6E3EC] text-[#1A181F] shadow-[0_22px_45px_-24px_rgba(26,24,31,0.28)] hover:border-[#9B72CF] hover:shadow-[0_26px_48px_-22px_rgba(59,25,84,0.32)]',
    meta: 'text-[#7348A8]',
    title: 'text-[#1A181F]',
    desc: 'text-[#595463]',
    link: 'bg-[#F6F2FB] border-[#E6E3EC] text-[#3B1954] hover:bg-[#3B1954] hover:text-white',
    detailBtn: 'bg-[#F6F2FB] text-[#3B1954]',
    featuredRow:
      'bg-[#F6F2FB] border-[#E6E3EC] hover:border-[#9B72CF] text-[#1A181F]',
    featuredBadge: 'bg-[#3B1954] text-white',
    featuredCta: 'text-[#3B1954]',
    statRow: 'bg-[#F6F2FB] border-[#E6E3EC] text-[#595463]',
    statValue: 'text-[#3B1954]',
  },
];

export function CuriositySection() {
  const [selectedItem, setSelectedItem] = useState<CuriosityItem | null>(null);
  const [filter, setFilter] = useState<'All' | 'Build' | 'Exploration' | 'Writing'>('All');
  const [isDesktop, setIsDesktop] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const handleFilterChange = (tab: 'All' | 'Build' | 'Exploration' | 'Writing') => {
    setFilter(tab);
    // Keep section anchored in view so switching from 5 cards to 1 card never drops the user into the footer
    if (sectionRef.current) {
      const rect = sectionRef.current.getBoundingClientRect();
      if (rect.top < 72 || rect.top > window.innerHeight * 0.5) {
        scrollToSection('curiosity');
      }
    }
  };

  const visibleItems =
    filter === 'All'
      ? CURIOSITY_ITEMS
      : CURIOSITY_ITEMS.filter((item) => item.filterCategories.includes(filter));

  return (
    <section
      id="curiosity"
      ref={sectionRef}
      aria-labelledby="curiosity-heading"
      className="bg-[#F6F2FB] py-24 sm:py-32 lg:py-36 border-b border-[#E6E3EC]"
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left Sticky Column: Heading, Intro & Category Filter */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_CALM }}
            className="lg:col-span-5 lg:sticky lg:top-28 space-y-6 max-w-[460px]"
          >
            <p className="text-xs font-semibold text-[#7348A8] uppercase tracking-wider">
              Projects, Teardowns &amp; Writing
            </p>

            <h2
              id="curiosity-heading"
              className="font-heading font-bold text-3xl sm:text-4xl lg:text-[2.25rem] leading-[1.16] tracking-[-0.02em] text-[#1A181F]"
            >
              CURIOSITY IN PRACTICE
            </h2>

            <p className="text-[15px] leading-[1.75] text-[#595463]">
              I&rsquo;m curious about how products work, why people use them, and where their experiences can be improved. I explore these questions through product analysis, independent projects, and writing—turning observations into ideas, experiments, and things I can build.
            </p>

            <div
              role="group"
              aria-label="Filter curiosity items"
              className="inline-flex flex-wrap items-center gap-1.5 p-1 bg-white border border-[#E6E3EC] rounded-xl"
            >
              {(['All', 'Build', 'Exploration', 'Writing'] as const).map((tab) => {
                const active = filter === tab;
                const label =
                  tab === 'All'
                    ? 'All (5)'
                    : tab === 'Build'
                    ? 'Projects (3)'
                    : tab === 'Exploration'
                    ? 'Teardowns'
                    : 'Writing';
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => handleFilterChange(tab)}
                    aria-pressed={active}
                    className={`relative px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer min-h-[36px] ${
                      active
                        ? 'text-white'
                        : 'text-[#595463] hover:text-[#1A181F]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="curiosity-filter-pill"
                        aria-hidden="true"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="absolute inset-0 rounded-lg bg-[#3B1954]"
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-[#595463]">
              Uniform stacked cards — click any card for details or use direct external links.
            </p>
          </motion.div>

          {/* Right Column: Compact Uniform Sticky-Stacking Cards Tilted Left/Right Like Spotify */}
          <div className="lg:col-span-6 lg:col-start-7 flex flex-col items-start lg:items-end space-y-8 lg:space-y-12 lg:min-h-[340px] lg:pr-4 lg:pb-20">
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleItems.map((item, idx) => {
                const globalIndex = CURIOSITY_ITEMS.findIndex((c) => c.id === item.id);
                const tone = CARD_TONES[globalIndex % CARD_TONES.length];
                const stickyClass = isDesktop
                  ? `lg:sticky ${STICKY_TOPS[idx % STICKY_TOPS.length]}`
                  : '';
                const zClass = Z_INDICES[idx % Z_INDICES.length];
                const tiltDeg = idx % 2 === 0 ? -1.5 : 1.5;

                return (
                  <motion.div
                    key={item.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -12, transition: { duration: 0.16, ease: EASE_CALM } }
                    }
                    transition={{ duration: 0.34, ease: EASE_CALM }}
                    className={`w-full max-w-[420px] ${stickyClass} ${zClass}`}
                  >
                    <motion.article
                      onClick={() => setSelectedItem(item)}
                      initial={
                        prefersReducedMotion
                          ? { rotate: tiltDeg }
                          : { opacity: 0, y: 18, rotate: tiltDeg }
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
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.38, ease: EASE_CALM }}
                      className={`group w-full min-h-[224px] ${
                        item.cardStat || item.featuredArticles?.length ? 'sm:min-h-[248px]' : 'sm:h-[248px]'
                      } rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-2.5 cursor-pointer transition-[background-color,border-color,box-shadow,color] duration-300 ${tone.container}`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className={`text-[11px] font-semibold tracking-wider uppercase ${tone.meta}`}>
                            0{globalIndex + 1} · {item.category}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedItem(item);
                            }}
                            aria-label={`Read details for ${item.title}`}
                            className={`w-7 h-7 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 hover:scale-105 cursor-pointer shrink-0 ${tone.detailBtn}`}
                          >
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <h3 className={`font-heading font-semibold text-[15.5px] sm:text-base leading-[1.26] ${tone.title}`}>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedItem(item);
                            }}
                            className="text-left group-hover:underline underline-offset-4 cursor-pointer"
                          >
                            {item.title}
                          </button>
                        </h3>

                        <p className={`text-[11px] leading-snug ${tone.meta}`}>
                          {item.subtitle}
                        </p>

                        <p className={`text-[12px] leading-[1.48] ${tone.desc}`}>
                          {item.summary}
                        </p>
                      </div>

                      {(item.cardStat || (item.featuredArticles && item.featuredArticles.length > 0)) && (
                        <div className="space-y-1.5 pt-0.5">
                          {item.cardStat && (
                            <div
                              className={`flex items-baseline gap-1.5 px-2.5 py-1.5 rounded-lg border text-[11px] ${tone.statRow}`}
                            >
                              <span
                                className={`font-heading font-semibold text-[12px] tabular-nums shrink-0 ${tone.statValue}`}
                              >
                                {item.cardStat.value}
                              </span>
                              <span className="font-medium leading-snug">
                                {item.cardStat.label}
                              </span>
                            </div>
                          )}

                          {item.featuredArticles?.map((article) => (
                            <a
                              key={article.url}
                              href={article.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className={`group/article flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border text-[11px] transition-colors ${tone.featuredRow}`}
                            >
                              <div className="min-w-0 flex items-center gap-2">
                                <span
                                  className={`px-1.5 py-0.5 rounded text-[10px] font-semibold tracking-tight shrink-0 ${tone.featuredBadge}`}
                                >
                                  {article.badge}
                                </span>
                                <span className="font-medium truncate">
                                  {article.title}
                                </span>
                              </div>
                              <span
                                className={`inline-flex items-center gap-0.5 font-medium shrink-0 whitespace-nowrap group-hover/article:underline underline-offset-2 ${tone.featuredCta}`}
                              >
                                <span>{article.ctaLabel}</span>
                                <ArrowUpRight
                                  className="w-3 h-3 transition-transform duration-150 group-hover/article:translate-x-0.5 group-hover/article:-translate-y-0.5"
                                  aria-hidden="true"
                                />
                              </span>
                            </a>
                          ))}
                        </div>
                      )}

                      <div className="flex items-center justify-between gap-3 pt-1 mt-auto">
                        <div className="flex flex-wrap items-center gap-2">
                          {item.links.map((link) => (
                            <a
                              key={link.url}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] font-medium transition-all duration-200 active:scale-[0.97] min-h-[28px] whitespace-nowrap ${tone.link}`}
                            >
                              <span>{link.label}</span>
                              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                            </a>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedItem(item);
                          }}
                          className={`text-[11px] font-medium hover:underline underline-offset-4 cursor-pointer shrink-0 whitespace-nowrap ${tone.meta}`}
                        >
                          Read notes
                        </button>
                      </div>
                    </motion.article>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Focused Project / Exploration Overlay */}
      <ProjectModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </section>
  );
}
