import { motion } from "framer-motion";
import siteConfig from "../data/site";
import Container from "./Container";
import FloatingArt from "./FloatingArt";
import { fadeUp, viewport } from "../lib/motion";

const groups = [
  {
    title: "Front-End",
    items: ["React", "Next.js", "JavaScript", "TypeScript", "Tailwind", "HTML & CSS"],
  },
  {
    title: "Product",
    items: ["Responsive layouts", "Motion", "Component structure", "Figma"],
  },
  {
    title: "Tools",
    items: ["Git & GitHub", "Vite", "REST APIs", "Redux"],
  },
];

function About() {
  return (
    <section id="about" className="relative overflow-hidden py-20 md:py-28">
      <FloatingArt variant="dots" className="top-16 right-[6%] h-14 w-14 text-rose/30" delay={0.3} />
      <Container>
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="font-display max-w-4xl text-[clamp(1.75rem,3.6vw,2.75rem)] font-bold leading-snug tracking-tight text-balance"
        >
          Front-end developer,{" "}
          <span className="gradient-text">React developer</span>
          <span className="text-rose"> /</span>
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mt-8 max-w-3xl text-lg leading-8 text-zinc-300"
        >
          {siteConfig.about.lead}
        </motion.p>

        <div className="mt-14 grid gap-8 border-t border-white/10 pt-10 lg:grid-cols-[180px_1fr]">
          <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">( About me )</p>
          <div className="max-w-3xl space-y-6 text-base leading-8 text-zinc-400">
            {siteConfig.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {groups.map((group, index) => (
            <motion.div
              key={group.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              transition={{ delay: index * 0.06 }}
              className="border-t border-white/10 pt-6"
            >
              <h3 className="text-sm font-semibold tracking-[0.18em] text-rose uppercase">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-2 text-zinc-300">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default About;
