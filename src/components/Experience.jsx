import { motion } from "framer-motion";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import FloatingArt from "./FloatingArt";
import { fadeUp, viewport } from "../lib/motion";

const timeline = [
  {
    year: "2026",
    title: "Frontend Developer Intern",
    company: "Codveda Technologies",
    points: [
      "Shipped responsive React interfaces.",
      "Tightened UI consistency across real screens.",
      "Practiced production frontend workflows.",
    ],
  },
  {
    year: "2025",
    title: "Frontend Development Diploma",
    company: "Route Academy",
    points: [
      "Built React and Next.js projects with routing and APIs.",
      "Worked through state, forms, and responsive layouts.",
    ],
  },
  {
    year: "2022 — 2026",
    title: "Computers & Artificial Intelligence",
    company: "Helwan University",
    points: [
      "Software engineering track.",
      "Graduation project Smart School received an A.",
    ],
  },
];

function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden py-20 md:py-28">
      <FloatingArt variant="code" className="top-24 left-[3%] h-12 w-16 text-rose/25" delay={0.5} />
      <FloatingArt variant="dots" className="right-[6%] bottom-24 h-14 w-14 text-gold/30" delay={1} />

      <Container>
        <SectionHeading
          title="Career &"
          accent="experience"
          subtitle="Training, an internship, and a graduation project that shipped."
        />

        <div className="relative mt-14">
          <div className="absolute top-2 bottom-2 left-3 hidden w-px bg-gradient-to-b from-rose via-gold/40 to-transparent md:block" />

          {timeline.map((item, index) => (
            <motion.article
              key={item.company}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              transition={{ delay: index * 0.08 }}
              className="relative grid gap-5 border-t border-white/10 py-8 last:border-b sm:py-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)_auto] lg:items-start lg:gap-10"
            >
              <motion.span
                aria-hidden
                className="absolute top-10 left-1.5 hidden h-3 w-3 rounded-full bg-rose shadow-[0_0_18px_rgba(251,113,133,0.8)] md:block"
                animate={{ scale: [1, 1.25, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2.4, repeat: Infinity, delay: index * 0.3 }}
              />
              <div>
                <p className="text-sm text-rose">{item.title}</p>
                <h3 className="font-display mt-2 text-2xl font-bold sm:text-3xl">{item.company}</h3>
              </div>
              <ul className="space-y-2 text-zinc-400">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose" />
                    <span className="leading-7">{point}</span>
                  </li>
                ))}
              </ul>
              <p className="font-display text-lg font-bold text-white lg:text-right">{item.year}</p>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Experience;
