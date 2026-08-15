import { motion, AnimatePresence } from "framer-motion";

export default function PageTransition({ active }) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.35 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="pointer-events-none fixed inset-0 z-998 bg-black"
        />
      )}
    </AnimatePresence>
  );
}