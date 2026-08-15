import { motion } from "framer-motion";

const techStack = [
  "React",
  "JavaScript",
  "TypeScript",
  "Node.js",
  "Tailwind CSS",
  "MongoDB",
  "MySQL",
  "Python",
  "C++",
  "Git",
  "Express.js",
  "Three.js",
  "GSAP",
  "Framer Motion",
];

export default function TechMarquee() {
  const items = [...techStack, ...techStack];

  return (
    <div className="relative overflow-hidden border-y border-white/[0.06] bg-white/[0.02] py-5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#080810] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#080810] to-transparent" />

      <div className="flex animate-marquee whitespace-nowrap">
        {items.map((tech, i) => (
          <span
            key={`${tech}-${i}`}
            className="mx-6 inline-flex items-center gap-2 font-mono text-sm text-zinc-400"
          >
            <span className="text-emerald-400/60">&lt;/&gt;</span>
            {tech}
            <span className="text-zinc-700">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
