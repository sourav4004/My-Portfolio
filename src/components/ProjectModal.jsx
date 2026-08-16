import { motion, AnimatePresence } from "framer-motion";

export default function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 px-6 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 40, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35 }}
            onClick={(e) => e.stopPropagation()}
            className="terminal-window w-full max-w-3xl overflow-hidden"
          >
            {/* Header */}
            <div className="terminal-header flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-500/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
              </div>
              <span className="font-mono text-xs text-zinc-500">
                {project.filename}
              </span>
              <button
                onClick={onClose}
                className="font-mono text-xs text-zinc-500 transition hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="h-56 w-full overflow-hidden">
              <img
                src={project.poster}
                alt={`${project.title} preview`}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-8">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-2xl font-bold">{project.title}</h3>
                {project.status && (
                  <span
                    className={`shrink-0 rounded-full px-3 py-1 font-mono text-xs uppercase ${
                      project.status === "deployed"
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "bg-amber-500/10 text-amber-400"
                    }`}
                  >
                    {project.status}
                  </span>
                )}
              </div>

              <p className="mt-4 leading-8 text-zinc-400">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {(project.tech || []).map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-white/5 bg-white/[0.03] px-3 py-1 font-mono text-xs text-zinc-400"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg bg-emerald-500 px-5 py-3 font-mono text-sm font-medium text-black transition hover:bg-emerald-400"
                >
                  live demo →
                </a>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-white/10 px-5 py-3 font-mono text-sm text-zinc-300 transition hover:border-emerald-500/30 hover:bg-white/5"
                >
                  view source
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
