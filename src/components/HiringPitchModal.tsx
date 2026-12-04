import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { X } from 'lucide-react';
import { startSmoothScroll, stopSmoothScroll } from '../utils/scroll';

interface HiringPitchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PITCH_PARAGRAPHS = [
  "I'm at the beginning of my Product Management journey, and I'm genuinely excited to learn how products are built, decisions are made, and teams turn user problems into meaningful solutions.",
  "I'm looking for an opportunity to work alongside experienced product managers, learn from real-world product challenges, and contribute wherever I can—as a Product Management Intern or in an entry-level APM role.",
  "I know I have a lot to learn, but I bring curiosity, a willingness to ask questions, a technical foundation, and the motivation to take ownership of my work.",
  "I'm not looking for a shortcut to the role. I'm looking for the opportunity to learn, contribute, and prove what I can bring to a team.",
];

const EASE_CALM = [0.22, 1, 0.36, 1] as const;

export function HiringPitchModal({ isOpen, onClose }: HiringPitchModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    stopSmoothScroll();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      startSmoothScroll();
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="hiring-pitch-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="hiring-pitch-modal-title"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: EASE_CALM }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A181F]/55 backdrop-blur-[3px] p-4 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            key="hiring-pitch-panel"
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
                  A Note to Future Teams
                </p>
                <h3
                  id="hiring-pitch-modal-title"
                  className="mt-1 font-heading font-bold text-xl sm:text-2xl text-[#1A181F]"
                >
                  One last thing before you go&hellip;
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close hiring pitch"
                className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg border border-[#E6E3EC] bg-white text-[#1A181F] hover:bg-[#EBE3F7] transition-colors cursor-pointer active:scale-95 shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div data-lenis-prevent className="p-6 sm:px-7 space-y-4 overflow-y-auto">
              {PITCH_PARAGRAPHS.map((paragraph, idx) => (
                <p key={idx} className="text-[15px] leading-[1.72] text-[#1A181F]">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="px-6 py-4 bg-[#F6F2FB] border-t border-[#E6E3EC] flex items-center justify-end shrink-0">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 text-xs font-medium bg-[#3B1954] text-white rounded-lg hover:bg-[#2A103D] transition-all duration-200 active:scale-[0.97] min-h-[38px] cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
