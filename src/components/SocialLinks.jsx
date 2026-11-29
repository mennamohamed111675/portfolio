import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp } from "react-icons/fa";
import siteConfig from "../data/site";

function SocialLinks({ className = "", variant = "row" }) {
  const links = [
    { href: siteConfig.github, label: "GitHub", icon: FaGithub },
    { href: siteConfig.linkedin, label: "LinkedIn", icon: FaLinkedin },
    { href: siteConfig.whatsapp, label: "WhatsApp", icon: FaWhatsapp },
    { href: `mailto:${siteConfig.email}`, label: "Email", icon: FaEnvelope },
  ];

  const items = links.map(({ href, label, icon: Icon }) => (
    <a
      key={label}
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      aria-label={label}
      className={
        variant === "pill"
          ? "flex h-10 w-10 items-center justify-center rounded-full text-zinc-200 transition hover:bg-white/10 hover:text-white"
          : "flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition duration-300 hover:-translate-y-0.5 hover:border-rose/50 hover:text-white"
      }
    >
      <Icon className="text-lg" />
    </a>
  ));

  if (variant === "pill") {
    return (
      <div className={`inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 ${className}`}>
        {items}
      </div>
    );
  }

  return <div className={`flex items-center gap-3 ${className}`}>{items}</div>;
}

export default SocialLinks;
