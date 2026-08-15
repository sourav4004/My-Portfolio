import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "./Logo";

const links = ["home", "about", "projects", "contact"];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = links.map((id) => document.getElementById(id));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      { threshold: [0.25, 0.45, 0.6, 0.8] }
    );

    sections.forEach((section) => section && observer.observe(section));

    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);

    return () => {
      sections.forEach((section) => section && observer.unobserve(section));
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full px-4 py-4 md:px-8 ${
        scrolled ? "backdrop-blur-2xl" : ""
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-xl border border-white/10 bg-[#080810]/85 px-5 py-3 shadow-[0_10px_40px_rgba(0,0,0,0.4)] backdrop-blur-2xl">
        <Logo />

        {/* Desktop Nav */}
        <div className="hidden items-center gap-1 rounded-lg border border-white/[0.06] bg-white/[0.02] p-1 md:flex">
          {links
            .filter((link) => link !== "home")
            .map((link) => (
              <a
                key={link}
                href={`#${link}`}
                onClick={handleNavClick}
                className={`group relative rounded-md px-5 py-2.5 font-mono text-sm capitalize transition-all duration-300 ${
                  active === link
                    ? "text-emerald-400"
                    : "text-zinc-500 hover:text-zinc-200"
                }`}
              >
                {active === link && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-md border border-emerald-500/20 bg-emerald-500/5"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">
                  <span className="text-zinc-600">./</span>
                  {link}
                </span>
              </a>
            ))}
        </div>

        <a
          href="#contact"
          className="hidden rounded-lg bg-emerald-500 px-5 py-2.5 font-mono text-sm font-medium text-black shadow-[0_0_20px_rgba(52,211,153,0.25)] transition hover:bg-emerald-400 md:block"
        >
          hire_me()
        </a>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          className="relative z-50 flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 font-mono text-sm text-emerald-400 md:hidden"
        >
          {menuOpen ? "✕" : "≡"}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mt-3 max-w-7xl rounded-xl border border-white/10 bg-[#0a0a12]/95 p-3 backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {links
                .filter((link) => link !== "home")
                .map((link) => (
                  <a
                    key={link}
                    href={`#${link}`}
                    onClick={handleNavClick}
                    className="rounded-lg px-4 py-3 font-mono text-sm capitalize text-zinc-400 transition hover:bg-white/5 hover:text-emerald-400"
                  >
                    <span className="text-zinc-600">./</span>
                    {link}
                  </a>
                ))}

              <a
                href="#contact"
                onClick={handleNavClick}
                className="mt-2 rounded-lg bg-emerald-500 py-3 text-center font-mono text-sm font-medium text-black"
              >
                hire_me()
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
