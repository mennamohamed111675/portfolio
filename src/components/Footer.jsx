import { FaArrowUp } from "react-icons/fa";
import siteConfig from "../data/site";
import Container from "./Container";
import SocialLinks from "./SocialLinks";

function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-12">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Let&apos;s build together.
            </p>
            <p className="mt-3 text-sm text-zinc-500">
              © {new Date().getFullYear()} {siteConfig.name}
            </p>
          </div>

          <SocialLinks />

          <a
            href="#home"
            className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
          >
            Back to top
            <FaArrowUp className="text-xs" />
          </a>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
