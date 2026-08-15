import { motion } from "framer-motion";

export default function Logo() {
  return (
    <motion.a
      href="#home"
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      whileHover={{ scale: 1.02 }}
      className="group relative inline-flex items-center gap-1 font-mono"
    >
      <span className="text-emerald-400 transition group-hover:text-emerald-300">
        &lt;
      </span>
      <span className="text-lg font-semibold tracking-tight text-zinc-100">
        Sourav
      </span>
      <span className="text-emerald-400 transition group-hover:text-emerald-300">
        /&gt;
      </span>
    </motion.a>
  );
}
