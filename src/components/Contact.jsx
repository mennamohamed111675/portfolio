import { useState } from "react";
import { motion } from "framer-motion";
import siteConfig from "../data/site";
import Container from "./Container";
import FloatingArt from "./FloatingArt";
import { fadeUp, viewport } from "../lib/motion";

const rows = [
  { label: "Email me", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { label: "Phone", value: siteConfig.phoneDisplay, href: `tel:+20${siteConfig.phone.slice(1)}` },
  { label: "WhatsApp", value: siteConfig.phoneDisplay, href: siteConfig.whatsapp },
  { label: "Location", value: siteConfig.location },
  { label: "LinkedIn", value: siteConfig.linkedinHandle, href: siteConfig.linkedin },
  { label: "GitHub", value: siteConfig.githubHandle, href: siteConfig.github },
];

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("Please fill in every field.");
      return;
    }

    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);

    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setStatus("Opening your email app…");
    setForm({ name: "", email: "", message: "" });
  };

  const fieldClass =
    "w-full border-b border-white/15 bg-transparent px-0 py-4 text-sm outline-none transition placeholder:text-zinc-600 focus:border-rose";

  return (
    <section id="contact" className="relative overflow-hidden py-20 md:py-28">
      <FloatingArt variant="spark" className="top-16 right-[8%] h-14 w-14 text-gold/40" delay={0.5} />
      <FloatingArt variant="rings" className="bottom-10 left-[4%] h-16 w-16 text-rose/25" delay={1} />
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewport}>
            <p className="text-xs tracking-[0.32em] text-zinc-500 uppercase">Get in touch</p>
            <h2 className="font-display mt-4 text-[clamp(2.1rem,5vw,3.6rem)] font-bold leading-[1.05] tracking-tight text-balance">
              Let&apos;s <span className="gradient-text">talk</span> about your idea.
            </h2>
            <p className="mt-6 max-w-md leading-8 text-zinc-400">
              Have a project in mind, or looking for someone to build the front end? Tell me what you are making.
            </p>

            <dl className="mt-10 space-y-5">
              {rows.map((row) => (
                <div key={row.label}>
                  <dt className="text-[11px] tracking-[0.22em] text-zinc-500 uppercase">{row.label}</dt>
                  <dd className="mt-1 text-base">
                    {row.href ? (
                      <a href={row.href} className="break-all transition hover:text-rose" target={row.href.startsWith("http") ? "_blank" : undefined} rel={row.href.startsWith("http") ? "noopener noreferrer" : undefined}>
                        {row.value}
                      </a>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          <motion.form
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            onSubmit={handleSubmit}
            className="lg:pt-10"
          >
            <h3 className="font-display text-2xl font-bold">Send a project inquiry</h3>
            <p className="mt-3 text-sm leading-7 text-zinc-500">
              Write the details and send. It opens your email app with the message ready.
            </p>

            <div className="mt-8 grid gap-2 sm:grid-cols-2 sm:gap-8">
              <label className="block">
                <span className="text-[11px] tracking-[0.2em] text-zinc-500 uppercase">Your name</span>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Menna"
                  required
                  className={fieldClass}
                />
              </label>
              <label className="block">
                <span className="text-[11px] tracking-[0.2em] text-zinc-500 uppercase">Your email</span>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  required
                  className={fieldClass}
                />
              </label>
            </div>

            <label className="mt-6 block">
              <span className="text-[11px] tracking-[0.2em] text-zinc-500 uppercase">How can I help?</span>
              <textarea
                name="message"
                rows="5"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                required
                className={`${fieldClass} resize-none`}
              />
            </label>

            <button
              type="submit"
              className="mt-8 rounded-full bg-rose px-8 py-3.5 text-xs font-semibold tracking-[0.18em] text-ink uppercase transition hover:bg-rose/90 hover:shadow-[0_0_32px_rgba(251,113,133,0.4)]"
            >
              Send message
            </button>
            {status && (
              <p className="mt-4 text-sm text-gold" role="status">
                {status}
              </p>
            )}
          </motion.form>
        </div>
      </Container>
    </section>
  );
}

export default Contact;
