import { useState } from "react";
import { motion } from "framer-motion";
import TextReveal from "./TextReveal";
import ProjectModal from "./ProjectModal";

const projects = [
  {
    title: "LifeLens AI",
    filename: "lifelens-ai.jsx",
    description:
      "An intelligent full-stack wellness tracker with AI-driven habit recommendations, daily journaling, sleep monitoring, productivity analytics, and Gemini-powered insights with real-time charts and report exports.",
    tech: ["React", "Express", "Gemini AI", "Recharts", "Tailwind"],
    live: "https://lifelensai-iota.vercel.app/",
    github: "https://github.com/sourav4004/lifelens-ai",
    poster: "/projects/lifelens-ai-poster.png",
    status: "deployed",
  },
  {
    title: "FormSathi",
    filename: "form-sathi.jsx",
    description:
      "An AI-powered assistant for government competitive exam preparation — intelligent form-filling guidance, error-prevention checks, and historical cutoff trend analytics in one place.",
    tech: ["React", "Vite", "Tailwind", "Node.js", "AI"],
    live: "https://form-sathi-mu.vercel.app/",
    github: "https://github.com/sourav4004/formSathi",
    poster: "/projects/formsathi-poster.png",
    status: "deployed",
  },
];

function GitHubIcon({ className = "h-4 w-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-1.005-.525-1.65-.18-1.65.105 0 .705.405 1.305 1.005 1.665.99.825 1.305 2.205.945 3.375-.27.855-.96 1.395-1.77 1.395-.42 0-.84-.135-1.14-.375-2.295 1.605-4.74 2.25-4.74 9.6 0 2.115.765 3.855 2.025 5.205-.195.495-.885 2.475.195 5.145 0 0 1.65.525 5.4-1.995 1.56.435 3.225.66 4.875.66 1.65 0 3.315-.225 4.875-.66 3.75 2.535 5.4 1.995 5.4 1.995 1.08-2.67.39-4.65.195-5.145 1.26-1.35 2.025-3.09 2.025-5.205 0-7.365-2.46-8.985-4.755-10.395-.3-.225-.72-.975-.015-2.01 1.395-2.205 1.395-5.025 0-7.035-.675-.195-1.395-.3-2.145-.3z" />
    </svg>
  );
}

function ExternalLinkIcon({ className = "h-4 w-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7V16" />
    </svg>
  );
}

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

        <div className="grid gap-6 md:grid-cols-2">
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
                <img
                  src={project.poster}
                  alt={`${project.title} preview`}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-semibold text-zinc-100">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-zinc-500">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="group/btn relative inline-flex flex-1 items-center justify-center gap-2 overflow-hidden rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 px-4 py-2.5 font-mono text-xs font-medium text-black shadow-[0_0_24px_rgba(52,211,153,0.25)] transition duration-300 hover:shadow-[0_0_32px_rgba(52,211,153,0.45)] sm:flex-none sm:min-w-[130px]"
                  >
                    <span className="absolute inset-0 bg-white/20 opacity-0 transition group-hover/btn:opacity-100" />
                    <ExternalLinkIcon className="relative h-3.5 w-3.5" />
                    <span className="relative">Live Demo</span>
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="group/btn inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2.5 font-mono text-xs text-zinc-300 backdrop-blur-sm transition duration-300 hover:border-emerald-500/35 hover:bg-emerald-500/[0.08] hover:text-emerald-400 hover:shadow-[0_0_20px_rgba(52,211,153,0.12)] sm:flex-none sm:min-w-[130px]"
                  >
                    <GitHubIcon className="h-3.5 w-3.5 transition group-hover/btn:scale-110" />
                    GitHub
                  </a>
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
