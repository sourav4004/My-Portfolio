import { motion } from "framer-motion";

export default function TextReveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
}) {
  return (
    <div className="overflow-hidden">
      <motion.div
        initial={{ y: "100%", opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true }}
        className={className}
      >
        <Tag>{children}</Tag>
      </motion.div>
    </div>
  );
}