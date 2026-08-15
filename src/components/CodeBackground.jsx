import { motion } from "framer-motion";

const snippets = [
  "const build = () => {",
  "import React from 'react'",
  "async function deploy()",
  "git commit -m 'feat'",
  "npm run build",
  "export default App",
  "useEffect(() => {}, [])",
  "return <Component />",
];

export default function CodeBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[-2] overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />

      {/* Floating code snippets */}
      {snippets.map((snippet, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0, 0.06, 0.06, 0],
            y: [0, -120],
          }}
          transition={{
            duration: 12 + i * 2,
            repeat: Infinity,
            delay: i * 1.8,
            ease: "linear",
          }}
          className="font-mono absolute whitespace-nowrap text-xs text-emerald-400/40"
          style={{
            left: `${8 + (i * 11) % 85}%`,
            top: `${60 + (i * 7) % 30}%`,
          }}
        >
          {snippet}
        </motion.span>
      ))}

      {/* Radial fade */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#080810_75%)]" />
    </div>
  );
}
