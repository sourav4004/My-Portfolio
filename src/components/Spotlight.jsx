import { motion as Motion, useMotionTemplate, useMotionValue, useReducedMotion } from "framer-motion";

export default function Spotlight({ children, className }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const reduced = useReducedMotion();
  const background = useMotionTemplate`radial-gradient(260px circle at ${x}px ${y}px, #53ffd31a, transparent)`;
  function track(event) {
    if (reduced || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - box.left);
    y.set(event.clientY - box.top);
  }

  return (
    <Motion.article className={`spotlight ${className}`} onPointerMove={track}
      initial={reduced ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "80px" }} transition={{ duration: .48, ease: "easeOut" }}>
      <Motion.div aria-hidden="true" className="spotlight-glow" style={{ background }} />
      {children}
    </Motion.article>
  );
}
