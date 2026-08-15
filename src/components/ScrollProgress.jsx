import { motion, useScroll } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <div className="fixed right-5 top-1/2 z-[60] hidden h-56 w-[6px] -translate-y-1/2 rounded-full bg-white/10 md:block">
      <motion.div
        style={{ scaleY: scrollYProgress }}
        className="h-full w-full origin-top rounded-full bg-gradient-to-b from-emerald-400 to-cyan-500 shadow-[0_0_18px_rgba(52,211,153,0.4)]"
      />
    </div>
  );
}