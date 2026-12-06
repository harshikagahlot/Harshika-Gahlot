import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'motion/react';
import { Mail, Github, BookOpen, Code2, ArrowUpRight, FileText } from 'lucide-react';
import { EXTERNAL_LINKS, HERO_HIGHLIGHTS } from '../../data/portfolioData';
import { scrollToSection } from '../../utils/scroll';

const ABOUT_TEXT =
  "I'm a final-semester BTech CSE/IT student exploring early-career opportunities in Product Management. I'm naturally curious about why people use products, where they struggle, and what makes an experience better. I explore these questions through user research, product teardowns, writing, and building software. With a technical background and some startup experience at EASTEAM, I'm interested in understanding how user needs, technology, and business decisions come together to shape products.";

const EASE_CALM = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const trackRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);
  const [emailRevealed, setEmailRevealed] = useState(false);
  const [stageTwoActive, setStageTwoActive] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end start'],
  });

  // Smoothed progress eliminates wheel-tick jumpiness on desktop
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.35,
  });

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      setStageTwoActive(latest >= 0.1);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  // Stage 1: Huge dark-purple name + editorial quote
  const quoteOpacity = useTransform(smoothProgress, [0.01, 0.08], [1, 0]);
  const quoteY = useTransform(smoothProgress, [0.01, 0.08], [0, -18]);
  const cueOpacity = useTransform(smoothProgress, [0.005, 0.05], [1, 0]);

  const heroNameScale = useTransform(smoothProgress, [0.01, 0.14, 0.21], [1, 0.42, 0.17]);
  const heroNameX = useTransform(smoothProgress, [0.01, 0.21], ['0px', '-18px']);
  const heroNameY = useTransform(smoothProgress, [0.01, 0.14, 0.21], ['0px', '-115px', '-205px']);
  const heroNameOpacity = useTransform(smoothProgress, [0.14, 0.21], [1, 0]);

  // Stage 2: Smaller lower-section name + social icons + Resume + About introduction
  const stageTwoOpacity = useTransform(smoothProgress, [0.1, 0.2], [0, 1]);
  const stageTwoY = useTransform(smoothProgress, [0.1, 0.2], [20, 0]);

  const animateDesktop = isDesktop && !prefersReducedMotion;
  const hasResumeUrl = Boolean(EXTERNAL_LINKS.resumeUrl);

  const resumeButtonClass =
    'group inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-[#3B1954] text-white text-xs font-medium tracking-wide hover:bg-[#2A103D] transition-colors min-h-[42px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B1954]';

  const iconClass =
    'w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#EBE3F7] hover:bg-[#3B1954] text-[#3B1954] hover:text-white flex items-center justify-center transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B1954]';

  const renderControls = (tabFocusable: boolean) => (
    <div className="flex flex-wrap items-center gap-4 sm:gap-5">
      <div
        className="flex items-center gap-2.5 sm:gap-3"
        role="group"
        aria-label="Contact and profile links"
      >
        <div
          className="relative"
          onMouseEnter={() => setEmailRevealed(true)}
          onMouseLeave={() => setEmailRevealed(false)}
        >
          <motion.a
            href={`mailto:${EXTERNAL_LINKS.email}`}
            onClick={() => setEmailRevealed(true)}
            onFocus={() => setEmailRevealed(true)}
            onBlur={() => setEmailRevealed(false)}
            tabIndex={tabFocusable ? 0 : -1}
            title={EXTERNAL_LINKS.email}
            aria-label={`Email ${EXTERNAL_LINKS.email}`}
            whileHover={prefersReducedMotion ? undefined : { y: -2 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            className={iconClass}
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
          </motion.a>

          <AnimatePresence>
            {emailRevealed && (
              <motion.div
                role="tooltip"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 4, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.97 }}
                transition={{ duration: 0.16, ease: EASE_CALM }}
                className="absolute left-0 top-full mt-2 z-30 px-3 py-1.5 rounded-lg bg-[#1A181F] text-white text-xs whitespace-nowrap shadow-md pointer-events-none"
              >
                {EXTERNAL_LINKS.email}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.a
          href={EXTERNAL_LINKS.github}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={tabFocusable ? 0 : -1}
          title="GitHub"
          aria-label="GitHub profile"
          whileHover={prefersReducedMotion ? undefined : { y: -2 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
          className={iconClass}
        >
          <Github className="w-4 h-4" aria-hidden="true" />
        </motion.a>

        <motion.a
          href={EXTERNAL_LINKS.productBlog}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={tabFocusable ? 0 : -1}
          title="Product blog — Product & Perspective"
          aria-label="Product blog — Product and Perspective"
          whileHover={prefersReducedMotion ? undefined : { y: -2 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
          className={iconClass}
        >
          <BookOpen className="w-4 h-4" aria-hidden="true" />
        </motion.a>

        <motion.a
          href={EXTERNAL_LINKS.devCommunity}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={tabFocusable ? 0 : -1}
          title="Dev Community"
          aria-label="Dev Community profile"
          whileHover={prefersReducedMotion ? undefined : { y: -2 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
          className={iconClass}
        >
          <Code2 className="w-4 h-4" aria-hidden="true" />
        </motion.a>
      </div>

      <span aria-hidden="true" className="hidden sm:block w-px h-7 bg-[#E6E3EC]" />

      {hasResumeUrl ? (
        <motion.a
          href={EXTERNAL_LINKS.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={tabFocusable ? 0 : -1}
          whileHover={prefersReducedMotion ? undefined : { y: -1.5 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
          className={resumeButtonClass}
        >
          <FileText className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Resume</span>
          <ArrowUpRight
            className="w-3.5 h-3.5 opacity-80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </motion.a>
      ) : (
        <motion.button
          type="button"
          tabIndex={tabFocusable ? 0 : -1}
          title="Resume link will be added soon"
          aria-label="Resume"
          whileHover={prefersReducedMotion ? undefined : { y: -1.5 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
          className={resumeButtonClass}
        >
          <FileText className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Resume</span>
          <ArrowUpRight
            className="w-3.5 h-3.5 opacity-80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </motion.button>
      )}
    </div>
  );

  return (
    <section
      id="home"
      ref={trackRef}
      aria-label="Harshika Gahlot"
      className="relative bg-white lg:h-[155vh] border-b border-[#E6E3EC]"
    >
      {/* Anchor target for "About" navigation link — lands at full crisp About visibility */}
      <div
        id="about"
        aria-hidden="true"
        className="hidden lg:block absolute top-[28%] inset-x-0 h-px pointer-events-none"
      />

      {/* Sticky Viewport Stage on Desktop */}
      <div className="lg:sticky lg:top-0 lg:h-screen flex items-center pt-24 pb-16 lg:pt-20 lg:pb-12">
        <div className="relative w-full max-w-[1320px] mx-auto px-5 sm:px-10 lg:px-14">
          {/* STAGE 1 (Desktop Animated) & Full Flow (Mobile / Reduced Motion) */}
          <div className="relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 lg:gap-10">
              <motion.h1
                style={
                  animateDesktop
                    ? {
                        scale: heroNameScale,
                        x: heroNameX,
                        y: heroNameY,
                        opacity: heroNameOpacity,
                        transformOrigin: 'top left',
                      }
                    : undefined
                }
                className="font-heading font-extrabold text-[3.4rem] sm:text-[5.25rem] lg:text-[7.1rem] xl:text-[8.25rem] leading-[0.9] tracking-[-0.04em] text-[#3B1954] will-change-transform shrink-0"
              >
                <motion.span
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, ease: EASE_CALM }}
                  className="block"
                >
                  Harshika
                </motion.span>
                <motion.span
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.08, ease: EASE_CALM }}
                  className="block mt-1"
                >
                  Gahlot
                </motion.span>
              </motion.h1>

              {/* Compact Numerical Highlights beside Name — glides out cleanly with the quote on scroll */}
              <motion.aside
                aria-label="Product work highlights"
                style={
                  animateDesktop
                    ? { opacity: quoteOpacity, y: quoteY }
                    : undefined
                }
                className={`w-full max-w-[420px] pt-6 border-t border-[#E6E3EC] lg:pt-0 lg:border-t-0 lg:border-l lg:border-[#E6E3EC] lg:pl-8 xl:pl-10 ${
                  animateDesktop && stageTwoActive ? 'pointer-events-none' : ''
                }`}
              >
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.24, ease: EASE_CALM }}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7348A8]">
                    PRODUCT WORK
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-x-6 sm:gap-x-7 gap-y-4 sm:gap-y-5">
                    {HERO_HIGHLIGHTS.map((item) => {
                      const tileClass =
                        'group block rounded-lg -m-2 p-2 transition-colors hover:bg-[#F6F2FB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B1954] cursor-pointer';
                      const inner = (
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5">
                            <p
                              className={`font-heading text-[#3B1954] tracking-[-0.025em] ${
                                item.compactValue
                                  ? 'font-bold text-[1.05rem] sm:text-[1.15rem] leading-[1.2] pt-1'
                                  : 'font-extrabold text-[1.55rem] sm:text-[1.8rem] leading-none tabular-nums'
                              }`}
                            >
                              {item.value}
                            </p>
                            <ArrowUpRight
                              className="w-3.5 h-3.5 text-[#9B72CF] group-hover:text-[#3B1954] transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                              aria-hidden="true"
                            />
                          </div>
                          <p className="text-[11.5px] sm:text-xs leading-[1.45] text-[#595463] group-hover:text-[#3B1954] transition-colors">
                            {item.description}
                          </p>
                        </div>
                      );

                      if (item.sectionId) {
                        return (
                          <a
                            key={item.description}
                            href={`#${item.sectionId}`}
                            tabIndex={animateDesktop && stageTwoActive ? -1 : 0}
                            onClick={(e) => {
                              e.preventDefault();
                              scrollToSection(item.sectionId!);
                            }}
                            className={tileClass}
                          >
                            {inner}
                          </a>
                        );
                      }

                      return (
                        <a
                          key={item.description}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={animateDesktop && stageTwoActive ? -1 : 0}
                          className={tileClass}
                        >
                          {inner}
                        </a>
                      );
                    })}
                  </div>
                </motion.div>
              </motion.aside>
            </div>

            {/* Editorial Quote: smaller font, shifted right under O/T of Gahlot, hanging quote mark */}
            <motion.blockquote
              style={
                animateDesktop
                  ? { opacity: quoteOpacity, y: quoteY }
                  : undefined
              }
              className={`mt-10 sm:mt-14 lg:mt-16 sm:ml-32 lg:ml-[16rem] xl:ml-[19rem] max-w-[36rem] ${
                animateDesktop && stageTwoActive ? 'pointer-events-none' : ''
              }`}
            >
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.18, ease: EASE_CALM }}
                className="relative pl-5 sm:pl-6 lg:pl-7 font-heading font-semibold text-[1.125rem] sm:text-[1.32rem] lg:text-[1.5rem] leading-[1.42] tracking-[-0.015em] text-[#1A181F]"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 font-heading font-extrabold text-[1.65rem] sm:text-[1.95rem] lg:text-[2.25rem] leading-none text-[#3B1954]"
                >
                  &ldquo;
                </span>
                Understand people beyond what they{' '}
                <span className="text-[#3B1954] font-bold">ask</span> for.
                <br className="hidden sm:inline" />{' '}
                Build for what truly{' '}
                <span className="text-[#3B1954] font-bold">matters</span> to them.
                <span
                  aria-hidden="true"
                  className="font-heading font-extrabold text-[1.65rem] sm:text-[1.95rem] lg:text-[2.25rem] leading-none text-[#3B1954] ml-1 align-[-0.14em]"
                >
                  &rdquo;
                </span>
              </motion.p>
            </motion.blockquote>
          </div>

          {/* STAGE 2 (Desktop Scroll Reveal): Smaller lower-section Name + Icons/Resume + About beside it */}
          {animateDesktop && (
            <motion.div
              style={{ opacity: stageTwoOpacity, y: stageTwoY }}
              aria-hidden={!stageTwoActive}
              className={`hidden lg:grid grid-cols-12 gap-12 items-center absolute inset-y-0 inset-x-5 sm:inset-x-10 lg:inset-x-14 z-20 ${
                stageTwoActive ? 'pointer-events-auto' : 'pointer-events-none'
              }`}
            >
              <div className="col-span-7 space-y-7">
                <p
                  aria-hidden="true"
                  className="font-heading font-bold text-[4.25rem] xl:text-[4.85rem] leading-[0.95] tracking-[-0.03em] text-[#3B1954]"
                >
                  <span className="block">Harshika</span>
                  <span className="block mt-1">Gahlot</span>
                </p>

                {renderControls(stageTwoActive)}
              </div>

              <div className="col-span-5 flex items-center">
                <div className="space-y-2.5 max-w-[450px]">
                  <p className="text-xs font-semibold text-[#7348A8] uppercase tracking-wider">
                    About
                  </p>
                  <p className="text-[15px] leading-[1.68] text-[#1A181F]">
                    {ABOUT_TEXT}
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Mobile & Reduced-Motion Icons + About Paragraph */}
          <div className={`${animateDesktop ? 'lg:hidden' : ''} mt-8 space-y-8`}>
            {renderControls(true)}

            <div
              id={isDesktop ? undefined : 'about'}
              className="pt-8 border-t border-[#E6E3EC] max-w-2xl space-y-2"
            >
              <p className="text-xs font-semibold text-[#7348A8] uppercase tracking-wider">
                About
              </p>
              <p className="text-sm sm:text-[15px] leading-[1.68] text-[#1A181F]">
                {ABOUT_TEXT}
              </p>
            </div>
          </div>
        </div>

        {/* Quiet Scroll Cue on Initial Desktop Viewport */}
        {animateDesktop && (
          <motion.button
            type="button"
            onClick={() => scrollToSection('about')}
            style={{ opacity: cueOpacity }}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45, ease: EASE_CALM }}
            tabIndex={stageTwoActive ? -1 : 0}
            aria-hidden={stageTwoActive}
            aria-label="Scroll to explore About section"
            className={`hidden lg:flex flex-col items-center gap-2 absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-[11px] font-medium tracking-[0.18em] uppercase text-[#7348A8]/80 hover:text-[#3B1954] transition-colors cursor-pointer ${
              stageTwoActive ? 'pointer-events-none' : ''
            }`}
          >
            <span>Scroll</span>
            <motion.span
              aria-hidden="true"
              animate={{ y: [0, 5, 0], opacity: [0.45, 1, 0.45] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-[1px] h-5 bg-[#9B72CF]"
            />
          </motion.button>
        )}
      </div>
    </section>
  );
}
