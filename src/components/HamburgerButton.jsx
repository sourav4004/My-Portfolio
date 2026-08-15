import { motion } from "framer-motion";

export default function HamburgerButton({ open, onClick }) {
  return (
    <button
      onClick={onClick}
      className="relative h-8 w-8 md:hidden"
      aria-label="Toggle Menu"
    >
      <motion.span
        animate={{
          rotate: open ? 45 : 0,
          y: open ? 8 : 0,
        }}
        className="absolute left-0 top-1 h-[2px] w-8 rounded-full bg-white"
      />

      <motion.span
        animate={{
          opacity: open ? 0 : 1,
        }}
        className="absolute left-0 top-3.5 h-[2px] w-8 rounded-full bg-white"
      />

      <motion.span
        animate={{
          rotate: open ? -45 : 0,
          y: open ? -8 : 0,
        }}
        className="absolute left-0 top-6 h-[2px] w-8 rounded-full bg-white"
      />
    </button>
  );
}