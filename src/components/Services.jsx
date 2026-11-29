import { motion } from "framer-motion";
import siteConfig from "../data/site";
import Container from "./Container";
import SectionHeading from "./SectionHeading";
import FloatingArt from "./FloatingArt";
import { fadeUp, viewport } from "../lib/motion";

function Services() {
  return (
    <section id="services" className="relative overflow-hidden py-20 md:py-28">
      <FloatingArt variant="rings" className="top-16 right-[4%] h-20 w-20 text-rose/25" delay={0.3} />
      <FloatingArt variant="spark" className="bottom-20 left-[5%] h-12 w-12 text-gold/40" delay={0.9} />

      <Container>
        <SectionHeading
          title="What I"
          accent="do"
          kicker="( Services )"
          subtitle={siteConfig.servicesIntro}
        />

        <div className="mt-14">
          {siteConfig.services.map((service, index) => (
            <motion.article
              key={service.index}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              transition={{ delay: index * 0.06 }}
              whileHover={{ x: 6 }}
              className="group grid gap-4 border-t border-white/10 py-10 last:border-b sm:py-12 lg:grid-cols-[120px_minmax(0,1fr)] lg:gap-10 lg:py-14"
            >
              <motion.p
                className="font-display text-2xl font-bold tracking-tight text-white/80 transition duration-300 group-hover:text-rose sm:text-3xl"
                whileInView={{ opacity: [0.4, 1] }}
                viewport={viewport}
              >
                ( {service.index} )
              </motion.p>
              <div className="min-w-0">
                <h3 className="font-display max-w-3xl text-2xl font-bold tracking-tight text-balance sm:text-4xl">
                  {service.title}
                </h3>
                <p className="mt-6 max-w-xl text-base leading-8 text-zinc-400">{service.text}</p>
                <ul className="mt-8 max-w-xl">
                  {service.items.map((item, itemIndex) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={viewport}
                      transition={{ delay: 0.08 * itemIndex }}
                      className="flex items-center gap-4 border-b border-white/10 py-3.5 text-base font-semibold"
                    >
                      <span className="w-6 text-xs font-medium text-rose">
                        0{itemIndex + 1}
                      </span>
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Services;
