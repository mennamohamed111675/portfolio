import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import projects from "../data/projects";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import ProjectMock from "./ProjectMock";
import FloatingArt from "./FloatingArt";
import { fadeUp, viewport } from "../lib/motion";

function ProjectLinks({ project }) {
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {project.live !== "#" && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-rose px-4 py-2 text-sm text-ink transition hover:bg-rose/90"
        >
          Visit website
          <FaExternalLinkAlt className="text-[11px]" />
        </a>
      )}
      {project.github !== "#" && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm transition hover:border-rose/50"
        >
          <FaGithub />
          GitHub
        </a>
      )}
    </div>
  );
}

function DemoLogin({ project }) {
  const accounts = Array.isArray(project.demo) ? project.demo : project.demo ? [project.demo] : [];
  if (!accounts.length) return null;

  return (
    <div className="mt-5 text-sm text-zinc-400">
      <p className="text-[11px] font-semibold tracking-[0.22em] text-gold uppercase">Demo login</p>
      <ul className="mt-3 space-y-2">
        {accounts.map((account) => (
          <li key={account.username}>
            <span className="font-semibold text-white">{account.role}</span>
            <span className="text-zinc-500"> — </span>
            {account.username}
            <span className="text-zinc-500"> / {account.password}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden py-20 md:py-28">
      <FloatingArt variant="spark" className="top-20 right-[5%] h-14 w-14 text-rose/30" delay={0.2} />
      <FloatingArt variant="rings" className="bottom-32 left-[4%] h-16 w-16 text-gold/25" delay={0.7} />

      <Container>
        <SectionHeading
          title="Selected"
          accent="projects"
          subtitle="Featured work, each with a live demo. Open it and click around."
        />

        <div className="mt-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              className="border-t border-white/10 py-14 last:border-b"
            >
              <p className="font-display text-4xl leading-none font-bold text-white/70 sm:text-5xl">
                <span className="gradient-text">{String(index + 1).padStart(2, "0")}</span>.
              </p>
              <div className="mt-6 grid items-center gap-8 lg:grid-cols-2">
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <p className="text-xs tracking-[0.22em] text-zinc-500 uppercase">
                    {project.role} · {project.year}
                  </p>
                  <h3 className="font-display mt-3 text-3xl font-bold sm:text-4xl">{project.title}</h3>
                  <p className="mt-4 leading-8 text-zinc-400">{project.description}</p>
                  <ul className="mt-4 space-y-2 text-sm text-zinc-300">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-rose" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <DemoLogin project={project} />
                  <ProjectLinks project={project} />
                </div>
                <motion.div
                  whileHover={{ y: -8, scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className={index % 2 === 1 ? "lg:order-1" : ""}
                >
                  <ProjectMock theme={project.theme} />
                </motion.div>
              </div>
            </motion.article>
          ))}
        </div>

        <a
          href="https://github.com/mennamohamed111675"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex text-sm text-zinc-300 underline-offset-4 transition hover:text-white hover:underline"
        >
          See all my projects on GitHub ↗
        </a>
      </Container>
    </section>
  );
}

export default Projects;
