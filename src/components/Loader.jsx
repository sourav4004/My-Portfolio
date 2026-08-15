import { motion, AnimatePresence } from "framer-motion";

const bootLines = [
  { text: "Initializing portfolio...", delay: 0 },
  { text: "Loading modules: React, Three.js, GSAP", delay: 0.4 },
  { text: "Compiling assets...", delay: 0.8 },
  { text: "Running build pipeline...", delay: 1.2 },
  { text: "✓ All systems ready", delay: 1.6, highlight: true },
];

export default function Loader({ isLoading }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[999] flex items-center justify-center overflow-hidden bg-[#050508]"
        >
          <div className="absolute inset-0 grid-bg opacity-30" />
          <div className="absolute h-72 w-72 rounded-full bg-emerald-500/10 blur-[100px]" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative w-full max-w-md px-6"
          >
            {/* Terminal-style loader */}
            <div className="terminal-window rounded-xl">
              <div className="terminal-header flex items-center gap-2 px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-red-500/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                <span className="ml-3 font-mono text-xs text-zinc-500">
                  boot.sh
                </span>
              </div>

              <div className="space-y-2 p-5 font-mono text-sm">
                {bootLines.map((line, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: line.delay, duration: 0.4 }}
                    className={
                      line.highlight ? "text-emerald-400" : "text-zinc-500"
                    }
                  >
                    <span className="text-emerald-400/60">&gt;</span> {line.text}
                  </motion.p>
                ))}

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2, duration: 0.4 }}
                  className="mt-4 flex items-center gap-2 text-zinc-400"
                >
                  <span className="text-emerald-400">➜</span>
                  <span>Welcome, visitor</span>
                  <span className="cursor-blink" />
                </motion.p>
              </div>
            </div>

            {/* Progress bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-6 h-1 overflow-hidden rounded-full bg-white/5"
            >
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2, ease: "easeInOut" }}
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
