import { useEffect, useRef, useState } from "react";
import { motion as Motion } from "framer-motion";
import { House, UserRound, Layers, Mail, Menu, X } from "lucide-react";
import Logo from "./Logo";
import ResumeButton from "./ResumeButton";
import "./navbar.css";

const links = [
  ["home", "Home", House],
  ["about", "About", UserRound],
  ["projects", "Projects", Layers],
  ["contact", "Contact", Mail],
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef(null);
  const close = () => setMenuOpen(false);

  useEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id)).filter(Boolean);
    const update = () => {
      const last = sections.findLast(section => section.getBoundingClientRect().top <= innerHeight * .38);
      setScrolled(scrollY > 24);
      setActive(last?.id ?? "home");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const desktop = matchMedia("(min-width: 48rem)");
    const dismiss = event => {
      if (!toggle.current?.closest("nav")?.contains(event.target)) setMenuOpen(false);
    };
    const onResize = () => setMenuOpen(false);
    desktop.addEventListener("change", onResize);
    document.addEventListener("pointerdown", dismiss);
    return () => {
      desktop.removeEventListener("change", onResize);
      document.removeEventListener("pointerdown", dismiss);
    };
  }, [menuOpen]);

  return (
    <header className="portfolio-header" data-scrolled={scrolled}>
      <nav aria-label="Main navigation" className="portfolio-nav" data-expanded={menuOpen}
        onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) close(); }}
        onKeyDown={event => {
          if (menuOpen && event.key === "Escape") {
            close();
            toggle.current.focus();
          }
        }}>
        <Logo onClick={close} />
        <ResumeButton />
        <button ref={toggle} type="button" className="nav-toggle" aria-label="Toggle menu"
          aria-expanded={menuOpen} aria-controls="portfolio-menu" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <div className="nav-tray" id="portfolio-menu" data-open={menuOpen}>
          {links.map(link => {
            const [id, label, Icon] = link;
            return (
              <a key={id} href={`#${id}`} onClick={close}
                aria-current={active === id ? "location" : undefined}>
                {active === id && (
                  <Motion.span className="nav-light" layoutId="nav-light" aria-hidden="true"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }} />
                )}
                <Icon size={17} strokeWidth={1.85} aria-hidden="true" />
                {label}
              </a>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
