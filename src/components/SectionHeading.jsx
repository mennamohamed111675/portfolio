import { motion } from "framer-motion";
import { fadeUp, viewport } from "../lib/motion";

function SectionHeading({ title, accent, kicker, subtitle }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      className="flex flex-col gap-6"
    >
      <h2 className="font-display max-w-full text-[clamp(1.85rem,4.2vw,3.25rem)] font-bold leading-[1.08] tracking-tight text-balance">
        {title}{" "}
        {accent ? <span className="gradient-text">{accent}</span> : null}
        <span className="text-rose"> /</span>
      </h2>
      <div className="max-w-xl lg:ml-auto lg:max-w-md lg:text-right">
        {kicker ? (
          <p className="text-xs font-medium tracking-[0.18em] text-zinc-500 uppercase sm:tracking-[0.24em]">{kicker}</p>
        ) : null}
        {subtitle ? (
          <p className={`text-base leading-8 text-zinc-300 sm:text-lg ${kicker ? "mt-3" : ""}`}>
            {subtitle}
          </p>
        ) : null}
      </div>
    </motion.div>
  );
}

export default SectionHeading;
