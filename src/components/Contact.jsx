import { motion } from "framer-motion";
import ContactForm from "./ContactForm";
import TerminalWindow from "./TerminalWindow";

const contactPoints = [
  { label: "Open to internships", cmd: "--intern" },
  { label: "Available for freelance", cmd: "--freelance" },
  { label: "Fast response", cmd: "--priority" },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative flex min-h-screen items-center px-4 py-24 sm:px-6 md:px-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
          {/* Left */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="section-label mb-4"
            >
              contact
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-4xl font-bold leading-tight md:text-5xl"
            >
              Let&apos;s{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                ship something
              </span>{" "}
              great
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.8 }}
              viewport={{ once: true }}
              className="mt-6 max-w-xl text-lg leading-8 text-zinc-400"
            >
              Whether it&apos;s a frontend role, freelance project, or creative
              collaboration — I&apos;m always open to building modern and
              meaningful digital experiences.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.8 }}
              viewport={{ once: true }}
              className="mt-8 flex flex-wrap gap-3"
            >
              {contactPoints.map((point) => (
                <span
                  key={point.label}
                  className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-xs backdrop-blur-xl"
                >
                  <span className="text-emerald-400">{point.cmd}</span>
                  <span className="ml-2 text-zinc-400">{point.label}</span>
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.8 }}
              viewport={{ once: true }}
              className="mt-10"
            >
              <TerminalWindow filename="~/contact/info.sh" className="max-w-md">
                <p className="text-zinc-500">
                  <span className="text-emerald-400">$</span> cat about.txt
                </p>
                <p className="mt-2 text-zinc-400">
                  Clean code. Clear communication.
                  <br />
                  On-time delivery. Every time.
                </p>
                <p className="mt-4 text-zinc-500">
                  <span className="text-emerald-400">$</span> echo $RESPONSE_TIME
                </p>
                <p className="text-emerald-400">&lt; 24 hours</p>
              </TerminalWindow>
            </motion.div>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}
