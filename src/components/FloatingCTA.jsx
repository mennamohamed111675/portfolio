import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.a
          href="#contact"
          initial={{ opacity: 0, y: 24, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.94 }}
          className="fixed bottom-5 right-5 z-50 rounded-full bg-rose px-5 py-3 text-sm font-semibold text-ink shadow-[0_12px_40px_rgba(251,113,133,0.45)] transition hover:bg-rose/90 sm:bottom-8 sm:right-8"
        >
          Let&apos;s talk
        </motion.a>
      ) : null}
    </AnimatePresence>
  );
}

export default FloatingCTA;
