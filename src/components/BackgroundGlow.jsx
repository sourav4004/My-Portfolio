import { motion } from "framer-motion";

export default function BackgroundGlow() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[-1] overflow-hidden">
      <motion.div
        animate={{ x: [0, 60, 0], y: [0, -40, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[8%] top-[12%] h-72 w-72 rounded-full bg-emerald-500/8 blur-[100px]"
      />

      <motion.div
        animate={{ x: [0, -50, 0], y: [0, 60, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[8%] top-[35%] h-80 w-80 rounded-full bg-cyan-500/6 blur-[100px]"
      />

      <motion.div
        animate={{ x: [0, 30, 0], y: [0, -30, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[8%] left-[30%] h-96 w-96 rounded-full bg-violet-500/6 blur-[120px]"
      />
    </div>
  );
}
