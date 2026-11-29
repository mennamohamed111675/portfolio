import { useRef } from "react";
import { TypeAnimation } from "react-type-animation";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { FaArrowDown } from "react-icons/fa";
import siteConfig from "../data/site";
import profileImg from "../assets/images/profile.jpg";
import Container from "./Container";
import SocialLinks from "./SocialLinks";
import CountUp from "./CountUp";
import FloatingArt from "./FloatingArt";
import { fadeUp, stagger } from "../lib/motion";

const chips = ["React", "Tailwind", "JavaScript"];

function ProfileCard({ ready }) {
  const cardRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 160, damping: 18, mass: 0.4 });
  const springY = useSpring(rotateY, { stiffness: 160, damping: 18, mass: 0.4 });
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(30);
  const glare = useMotionTemplate`radial-gradient(420px circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.22), transparent 55%)`;

  const tiltFromPoint = (clientX, clientY) => {
    if (reduceMotion) return;
    const node = cardRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const px = (clientX - rect.left) / rect.width;
    const py = (clientY - rect.top) / rect.height;
    rotateX.set((0.5 - py) * 14);
    rotateY.set((px - 0.5) * 16);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const resetTilt = () => {
    rotateX.set(0);
    rotateY.set(0);
    glareX.set(50);
    glareY.set(30);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.94 }}
      animate={ready ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className="relative mx-auto w-full max-w-[340px] [perspective:1100px] lg:max-w-[420px]"
    >
      <FloatingArt variant="spark" className="-top-5 -left-3 h-11 w-11 text-rose/70 sm:h-14 sm:w-14" delay={0.2} />
      <FloatingArt variant="spark" className="-right-3 -bottom-4 h-11 w-11 text-gold/70 sm:h-14 sm:w-14" delay={0.8} />

      <motion.div
        ref={cardRef}
        onMouseMove={(event) => tiltFromPoint(event.clientX, event.clientY)}
        onMouseLeave={resetTilt}
        onTouchMove={(event) => {
          const touch = event.touches[0];
          if (touch) tiltFromPoint(touch.clientX, touch.clientY);
        }}
        onTouchEnd={resetTilt}
        style={{
          rotateX: reduceMotion ? 0 : springX,
          rotateY: reduceMotion ? 0 : springY,
          transformStyle: "preserve-3d",
        }}
        animate={reduceMotion || !ready ? undefined : { y: [0, -12, 0] }}
        transition={
          reduceMotion || !ready
            ? undefined
            : { duration: 6.5, repeat: Infinity, ease: "easeInOut" }
        }
        className="relative touch-pan-y"
      >
        <div className="absolute inset-6 rounded-[2.2rem] bg-rose/25 blur-3xl" />

        <div className="relative overflow-hidden rounded-[2.1rem] p-[2px]">
          <div className="spin-slow pointer-events-none absolute inset-[-45%] bg-[conic-gradient(from_120deg,#fb7185,#e7c39a,#fda4af,#fb7185)] opacity-90" />

          <div className="relative overflow-hidden rounded-[2rem] bg-ink p-1.5">
            <div className="aspect-[4/5] overflow-hidden rounded-[1.65rem]">
              <motion.img
                src={profileImg}
                alt={`${siteConfig.name}, Frontend Developer`}
                className="h-full w-full origin-[50%_28%] object-cover object-[50%_18%] will-change-transform"
                initial={false}
                animate={
                  reduceMotion || !ready
                    ? { scale: 1.18 }
                    : { scale: [1.18, 1.24, 1.18] }
                }
                transition={
                  reduceMotion || !ready
                    ? undefined
                    : { duration: 10, repeat: Infinity, ease: "easeInOut" }
                }
              />
              <motion.div
                aria-hidden
                className="pointer-events-none absolute inset-0 mix-blend-soft-light"
                style={{ background: glare }}
              />
            </div>

            <div className="absolute inset-x-2 bottom-2 flex flex-wrap justify-center gap-1.5 sm:inset-x-3 sm:bottom-3 sm:gap-2">
              {chips.map((chip, index) => (
                <motion.span
                  key={chip}
                  initial={{ opacity: 0, y: 10 }}
                  animate={ready ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.45 + index * 0.08, duration: 0.45 }}
                  className="rounded-full border border-white/20 bg-black/70 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-md sm:px-3 sm:text-[11px]"
                >
                  {chip}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Hero({ ready }) {
  const typeSequence = siteConfig.typewriterRoles.flatMap((role) => [role, 1800]);

  return (
    <section id="home" className="relative flex min-h-screen flex-col justify-center overflow-x-clip pt-24 pb-14">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(240px,0.9fr)] lg:gap-12">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate={ready ? "show" : "hidden"}
            className="min-w-0"
          >
            <motion.p variants={fadeUp} className="text-sm font-medium tracking-[0.16em] text-rose uppercase">
              {siteConfig.location}
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="font-display mt-3 text-[clamp(2.5rem,6.5vw,4.5rem)] font-extrabold leading-[0.98] tracking-tight"
            >
              Menna
              <br />
              <span className="gradient-text">Mohamed</span>
            </motion.h1>

            <motion.div
              variants={fadeUp}
              className="mt-5 h-9 text-lg font-medium text-gold sm:h-10 sm:text-2xl"
            >
              {ready ? (
                <TypeAnimation sequence={typeSequence} speed={46} repeat={Infinity} />
              ) : (
                siteConfig.role
              )}
            </motion.div>

            <motion.p variants={fadeUp} className="mt-4 max-w-xl text-base leading-8 text-zinc-400 sm:text-lg">
              {siteConfig.tagline}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
              <SocialLinks variant="pill" />
              {siteConfig.cvUrl && (
                <a
                  href={siteConfig.cvUrl}
                  download="Menna-Mohamed-CV.pdf"
                  className="rounded-full bg-rose px-6 py-3 text-sm font-semibold text-ink shadow-[0_0_28px_rgba(251,113,133,0.4)] transition duration-300 hover:bg-rose/90 sm:px-7"
                >
                  Download CV
                </a>
              )}
            </motion.div>

            <motion.dl variants={fadeUp} className="mt-10 grid grid-cols-3 gap-3 sm:gap-6">
              {siteConfig.heroStats.map((stat) => (
                <div key={stat.label} className="min-w-0">
                  <dt className="font-display text-xl font-bold sm:text-3xl">
                    <CountUp value={stat.value} suffix={stat.suffix} />
                  </dt>
                  <dd className="mt-1 text-xs leading-snug text-zinc-500 sm:text-sm">{stat.label}</dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>

          <ProfileCard ready={ready} />
        </div>

        <a
          href="#services"
          className="mx-auto mt-12 flex w-fit items-center gap-2 text-xs font-medium tracking-[0.2em] text-zinc-500 uppercase transition hover:text-white"
        >
          Scroll
          <FaArrowDown className="animate-bounce text-[10px]" />
        </a>
      </Container>
    </section>
  );
}

export default Hero;
