import { useEffect, useRef, useState } from "react";

const LINES = [
  [
    { text: "const ", tone: "kw" },
    { text: "dev", tone: "fn" },
    { text: " = {", tone: "plain" },
  ],
  [
    { text: "  name: ", tone: "key" },
    { text: '"Menna Mohamed"', tone: "str" },
    { text: ",", tone: "plain" },
  ],
  [
    { text: "  role: ", tone: "key" },
    { text: '"Frontend Developer"', tone: "str" },
    { text: ",", tone: "plain" },
  ],
  [
    { text: "  from: ", tone: "key" },
    { text: '"Cairo, Egypt"', tone: "str" },
    { text: ",", tone: "plain" },
  ],
  [
    { text: "  stack: ", tone: "key" },
    { text: '["React", "Next.js"]', tone: "str" },
  ],
  [{ text: "}", tone: "plain" }],
];

const TONE = {
  kw: "text-[#fb7185]",
  fn: "text-[#e7c39a]",
  key: "text-[#fda4af]",
  str: "text-[#86efac]",
  plain: "text-zinc-300",
};

const TOTAL = LINES.reduce(
  (sum, line) => sum + line.reduce((n, part) => n + part.text.length, 0),
  0
);

function sliceLines(count) {
  const shown = [];
  let left = count;

  for (const line of LINES) {
    if (left <= 0) break;
    const parts = [];
    for (const part of line) {
      if (left <= 0) break;
      const take = Math.min(part.text.length, left);
      parts.push({ tone: part.tone, text: part.text.slice(0, take) });
      left -= take;
    }
    shown.push(parts);
  }

  return shown;
}

function Intro({ onDone }) {
  const [count, setCount] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const onDoneRef = useRef(onDone);
  const closed = useRef(false);

  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  const close = () => {
    if (closed.current) return;
    closed.current = true;
    document.body.style.overflow = "";
    onDoneRef.current();
  };

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      close();
      return undefined;
    }

    document.body.style.overflow = "hidden";
    let typed = 0;
    const id = setInterval(() => {
      typed += 1;
      setCount(typed);
      if (typed >= TOTAL) clearInterval(id);
    }, 32);

    const onKey = (event) => {
      if (event.key === "Escape" || event.key === "Enter") close();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      clearInterval(id);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (count < TOTAL || closed.current) return undefined;
    const hold = setTimeout(() => setLeaving(true), 420);
    const done = setTimeout(close, 980);
    return () => {
      clearTimeout(hold);
      clearTimeout(done);
    };
  }, [count]);

  const progress = Math.min(100, Math.round((count / TOTAL) * 100));
  const shown = sliceLines(count);

  return (
    <div
      className={`fixed inset-0 z-[80] bg-ink text-white transition-opacity duration-700 ${
        leaving ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      role="dialog"
      aria-label="Loading portfolio"
    >
      <div className="flex h-full items-center justify-center px-6">
        <div className="font-mono text-sm leading-8 sm:text-lg">
          {shown.map((line, lineIndex) => (
            <div key={lineIndex}>
              {line.map((part, partIndex) => (
                <span key={`${lineIndex}-${partIndex}`} className={TONE[part.tone]}>
                  {part.text}
                </span>
              ))}
            </div>
          ))}
          <span className="caret-blink ml-1 inline-block h-4 w-2 translate-y-0.5 bg-rose align-middle" />
        </div>
      </div>

      <button
        type="button"
        onClick={close}
        className="absolute right-6 top-6 text-xs uppercase tracking-[0.28em] text-zinc-500 transition hover:text-white"
      >
        Skip
      </button>

      <div className="absolute bottom-8 left-6 right-6 sm:left-10">
        <p className="font-display text-5xl font-bold tabular-nums sm:text-6xl">{progress}%</p>
        <div className="mt-4 h-px w-full bg-white/10">
          <div
            className="h-px bg-gradient-to-r from-rose to-gold transition-[width] duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export default Intro;
