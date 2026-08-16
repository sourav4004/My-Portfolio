import { motion } from "framer-motion";

const socials = [
  { name: "GitHub", href: "https://github.com/sourav4004", icon: "⌥" },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/sourav-singh-92852a363?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    icon: "in",
  },
];

export default function Footer() {
  return (
    <footer className="relative px-6 pb-10 pt-16 md:px-16">
      <div className="mx-auto mb-12 flex max-w-6xl items-center gap-4">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <span className="font-mono text-xs text-zinc-600">EOF</span>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="font-mono text-2xl font-medium leading-relaxed text-zinc-200 md:text-3xl">
            <span className="text-emerald-400">export</span>{" "}
            <span className="text-cyan-400">default</span> collaboration;
          </p>

          <p className="mt-3 text-base text-zinc-500">
            Open to internships, freelance, and collaborations.
          </p>

          <a
            href="#contact"
            className="mt-6 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-5 py-3 font-mono text-sm text-zinc-300 transition hover:border-emerald-500/30 hover:text-emerald-400"
          >
            ./contact.sh →
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-start gap-3 md:justify-end"
        >
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 font-mono text-sm text-zinc-400 transition hover:border-emerald-500/25 hover:text-emerald-400"
            >
              <span className="text-xs text-zinc-600 group-hover:text-emerald-500/60">
                {social.icon}
              </span>
              {social.name}
            </a>
          ))}
        </motion.div>
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 font-mono text-xs text-zinc-600 sm:flex-row">
        <p>© 2026 Sourav Singh. All rights reserved.</p>
        <p>
          <span className="text-emerald-500/60">●</span> Built with React +
          Tailwind
        </p>
      </div>
    </footer>
  );
}
