import { useState } from "react";
import { motion } from "framer-motion";
import TextReveal from "./TextReveal";
import ProjectModal from "./ProjectModal";

const projects = [
  {
    title: "3D Portfolio Experience",
    filename: "portfolio-3d.tsx",
    description:
      "An immersive portfolio with Three.js, smooth GSAP animations, and interactive 3D elements that push web experiences forward.",
    tech: ["React", "Three.js", "GSAP"],
    live: "#",
    github: "#",
    status: "deployed",
  },
  {
    title: "Luxury Brand Landing Page",
    filename: "brand-landing.jsx",
    description:
      "A high-end landing page with cinematic scroll interactions, refined motion design, and conversion-focused UX patterns.",
    tech: ["React", "Framer Motion", "Tailwind"],
    live: "#",
    github: "#",
    status: "deployed",
  },
  {
    title: "Interactive Product Showcase",
    filename: "product-showcase.tsx",
    description:
      "Premium product presentation with scroll-driven animations, micro-interactions, and immersive visual storytelling.",
    tech: ["React", "Motion", "UI Systems"],
    live: "#",
    github: "#",
    status: "in-progress",
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="min-h-screen px-6 py-24 md:px-16">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="section-label mb-4">projects</p>

          <TextReveal className="text-4xl font-bold md:text-5xl">
            Featured Repositories
          </TextReveal>

          <p className="mt-4 max-w-xl font-mono text-sm text-zinc-500">
            ls ~/projects — {projects.length} repositories found
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              onClick={() => setSelectedProject(project)}
              className="group relative cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-[#0e0e16] transition duration-500 hover:border-emerald-500/25 hover:shadow-[0_0_40px_rgba(52,211,153,0.08)]"
            >
              {/* File header */}
              <div className="flex items-center justify-between border-b border-white/[0.06] bg-white/[0.02] px-4 py-3">
                <div className="flex items-center gap-2 font-mono text-xs">
                  <span className="text-emerald-400">📄</span>
                  <span className="text-zinc-400">{project.filename}</span>
                </div>
                <span
                  className={`rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                    project.status === "deployed"
                      ? "bg-emerald-500/10 text-emerald-400"
                      : "bg-amber-500/10 text-amber-400"
                  }`}
                >
                  {project.status}
                </span>
              </div>

              {/* Preview area */}
              <div className="relative h-44 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/20 via-[#0e0e16] to-violet-600/15 transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 p-4 font-mono text-[10px] leading-relaxed text-zinc-600 opacity-60">
                  <p>
                    <span className="text-violet-400/60">import</span> React
                  </p>
                  <p>
                    <span className="text-violet-400/60">export</span>{" "}
                    <span className="text-cyan-400/60">default</span>{" "}
                    {project.title.replace(/\s/g, "")}
                  </p>
                  <p className="mt-2 text-emerald-400/40">{"// ..."}</p>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 backdrop-blur-sm transition duration-300 group-hover:opacity-100">
                  <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 font-mono text-sm text-emerald-400">
                    git view --details
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-semibold text-zinc-100">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-zinc-500">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-white/5 bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-zinc-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
