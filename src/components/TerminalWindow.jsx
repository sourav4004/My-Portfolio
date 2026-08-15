import { motion } from "framer-motion";

const trafficLights = [
  { color: "bg-red-500/80", shadow: "shadow-red-500/30" },
  { color: "bg-amber-400/80", shadow: "shadow-amber-400/30" },
  { color: "bg-emerald-400/80", shadow: "shadow-emerald-400/30" },
];

export default function TerminalWindow({
  title = "terminal",
  filename,
  children,
  className = "",
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className={`terminal-window relative overflow-hidden rounded-2xl ${className}`}
    >
      {/* Header */}
      <div className="terminal-header flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          {trafficLights.map((light, i) => (
            <span
              key={i}
              className={`h-3 w-3 rounded-full ${light.color} shadow-sm ${light.shadow}`}
            />
          ))}
        </div>

        <span className="font-mono text-xs text-zinc-500">
          {filename || title}
        </span>

        <div className="w-16" />
      </div>

      {/* Body */}
      <div className="relative p-5 font-mono text-sm leading-relaxed md:p-6">
        {children}
      </div>
    </motion.div>
  );
}
