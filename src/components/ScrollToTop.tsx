import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { FiArrowUp } from 'react-icons/fi';

/**
 * Floating "back to top" button in the bottom-right corner, styled like ContactButton.
 * A ring around it fills up as the page is scrolled, like a loading indicator.
 */
export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Scroll to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.8 }}
          transition={{ duration: 0.25 }}
          className="group fixed bottom-5 right-5 sm:bottom-8 sm:right-8 z-50 h-14 w-14 sm:h-16 sm:w-16"
        >
          {/* Scroll progress ring */}
          <svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden>
            <defs>
              <linearGradient id="scroll-ring" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#B600A8" />
                <stop offset="55%" stopColor="#7621B0" />
                <stop offset="100%" stopColor="#BE4C00" />
              </linearGradient>
            </defs>
            <circle cx="32" cy="32" r="30" fill="none" stroke="#D7E2EA" strokeOpacity="0.15" strokeWidth="3" />
            <motion.circle
              cx="32"
              cy="32"
              r="30"
              fill="none"
              stroke="url(#scroll-ring)"
              strokeWidth="3"
              strokeLinecap="round"
              style={{ pathLength: progress }}
            />
          </svg>

          {/* Button */}
          <span
            className="absolute inset-[6px] flex items-center justify-center rounded-full text-white transition-transform duration-200 group-hover:scale-110"
            style={{
              background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
              boxShadow: '0px 4px 12px rgba(181, 1, 167, 0.35), 4px 4px 12px #7721B1 inset',
              outline: '2px solid #FFFFFF',
              outlineOffset: '-3px',
            }}
          >
            <FiArrowUp className="text-xl sm:text-2xl" strokeWidth={2.5} aria-hidden />
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
