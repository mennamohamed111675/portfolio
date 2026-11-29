import { motion, useReducedMotion } from "framer-motion";

const shapes = {
  rings: (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden className="h-full w-full">
      <circle cx="60" cy="60" r="48" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
      <circle cx="60" cy="60" r="30" stroke="currentColor" strokeWidth="1.2" opacity="0.8" />
      <circle cx="60" cy="60" r="8" fill="currentColor" opacity="0.9" />
    </svg>
  ),
  spark: (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden className="h-full w-full">
      <path
        d="M40 4 L46 30 L72 36 L46 42 L40 68 L34 42 L8 36 L34 30 Z"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="currentColor"
        fillOpacity="0.12"
      />
    </svg>
  ),
  code: (
    <svg viewBox="0 0 96 64" fill="none" aria-hidden className="h-full w-full">
      <path d="M28 10 L8 32 L28 54" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M68 10 L88 32 L68 54" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M54 8 L42 56" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  ),
  dots: (
    <svg viewBox="0 0 72 72" fill="none" aria-hidden className="h-full w-full">
      <circle cx="12" cy="12" r="4" fill="currentColor" />
      <circle cx="36" cy="12" r="4" fill="currentColor" opacity="0.65" />
      <circle cx="60" cy="12" r="4" fill="currentColor" opacity="0.35" />
      <circle cx="12" cy="36" r="4" fill="currentColor" opacity="0.65" />
      <circle cx="36" cy="36" r="4" fill="currentColor" />
      <circle cx="60" cy="36" r="4" fill="currentColor" opacity="0.65" />
      <circle cx="12" cy="60" r="4" fill="currentColor" opacity="0.35" />
      <circle cx="36" cy="60" r="4" fill="currentColor" opacity="0.65" />
      <circle cx="60" cy="60" r="4" fill="currentColor" />
    </svg>
  ),
};

function FloatingArt({ variant = "rings", className = "", delay = 0 }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden
      className={`pointer-events-none absolute text-rose/40 ${className}`}
      animate={reduceMotion ? undefined : { y: [0, -14, 0], rotate: [0, 8, 0] }}
      transition={{ duration: 7 + delay, repeat: Infinity, ease: "easeInOut", delay }}
    >
      {shapes[variant]}
    </motion.div>
  );
}

export default FloatingArt;
