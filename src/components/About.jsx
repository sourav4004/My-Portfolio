import { motion } from "framer-motion";
import ParallaxSection from "./ParallaxSection";

const skillGroups = [
  {
    title: "Languages",
    icon: "{}",
    items: ["C++", "JavaScript", "Python"],
    color: "emerald",
  },
  {
    title: "Frontend",
    icon: "⚛",
    items: ["HTML", "CSS", "React.js", "Tailwind CSS"],
    color: "cyan",
  },
  {
    title: "Backend",
    icon: "⚙",
    items: ["Node.js", "Express.js"],
    color: "violet",
  },
  {
    title: "Database",
    icon: "🗄",
    items: ["MySQL", "MongoDB"],
    color: "amber",
  },
  {
    title: "Core CS",
    icon: "🧠",
    items: ["DSA", "OOPs", "DBMS", "OS", "CN"],
    color: "emerald",
  },
  {
    title: "Soft Skills",
    icon: "✦",
    items: ["Problem Solving", "Teamwork", "Communication"],
    color: "cyan",
  },
];

const colorMap = {
  emerald: {
    border: "group-hover:border-emerald-500/30",
    glow: "group-hover:shadow-[0_0_30px_rgba(52,211,153,0.1)]",
    icon: "bg-emerald-500/10 text-emerald-400",
    tag: "group-hover:border-emerald-500/20 group-hover:text-emerald-300",
    line: "from-emerald-500 to-cyan-400",
  },
  cyan: {
    border: "group-hover:border-cyan-500/30",
    glow: "group-hover:shadow-[0_0_30px_rgba(34,211,238,0.1)]",
    icon: "bg-cyan-500/10 text-cyan-400",
    tag: "group-hover:border-cyan-500/20 group-hover:text-cyan-300",
    line: "from-cyan-500 to-violet-400",
  },
  violet: {
    border: "group-hover:border-violet-500/30",
    glow: "group-hover:shadow-[0_0_30px_rgba(167,139,250,0.1)]",
    icon: "bg-violet-500/10 text-violet-400",
    tag: "group-hover:border-violet-500/20 group-hover:text-violet-300",
    line: "from-violet-500 to-purple-400",
  },
  amber: {
    border: "group-hover:border-amber-500/30",
    glow: "group-hover:shadow-[0_0_30px_rgba(251,191,36,0.1)]",
    icon: "bg-amber-500/10 text-amber-400",
    tag: "group-hover:border-amber-500/20 group-hover:text-amber-300",
    line: "from-amber-500 to-orange-400",
  },
};

export default function About() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center px-6 py-24 md:px-16"
    >
      <ParallaxSection>
        <div className="mx-auto grid max-w-6xl items-start gap-16 lg:grid-cols-2">
          {/* Left */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="section-label mb-4"
            >
              about_me
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="max-w-2xl text-4xl font-bold leading-tight tracking-tight md:text-5xl"
            >
              Turning complex problems into{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                elegant code
              </span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.8 }}
              viewport={{ once: true }}
              className="mt-8 space-y-4"
            >
              <p className="max-w-xl text-lg leading-8 text-zinc-400">
                I&apos;m a developer who believes great software is built at
                the intersection of clean code, thoughtful design, and user
                empathy. Every line I write serves a purpose.
              </p>
              <p className="max-w-xl text-lg leading-8 text-zinc-500">
                From architecting responsive frontends to building robust
                backends, I focus on writing maintainable, scalable solutions
                that stand the test of time.
              </p>
            </motion.div>

            {/* Code snippet card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              viewport={{ once: true }}
              className="mt-10 rounded-xl border border-white/10 bg-[#0e0e16] p-5 font-mono text-sm"
            >
              <p className="text-zinc-500">
                <span className="syntax-comment">/**</span>
              </p>
              <p className="pl-2 syntax-comment">
                * Philosophy: Write code that humans
              </p>
              <p className="pl-2 syntax-comment">
                * can read, and machines can run.
              </p>
              <p className="text-zinc-500">
                <span className="syntax-comment"> */</span>
              </p>
            </motion.div>
          </div>

          {/* Right — Skills grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            {skillGroups.map((group, i) => {
              const colors = colorMap[group.color];

              return (
                <motion.div
                  key={group.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -6 }}
                  className={`group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] p-5 backdrop-blur-xl transition-all duration-500 ${colors.border} ${colors.glow}`}
                >
                  <div
                    className={`absolute left-0 top-0 h-[2px] w-0 bg-gradient-to-r ${colors.line} transition-all duration-500 group-hover:w-full`}
                  />

                  <div className="mb-4 flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg font-mono text-sm ${colors.icon}`}
                    >
                      {group.icon}
                    </div>
                    <h3 className="font-mono text-sm font-semibold text-zinc-200">
                      {group.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className={`rounded-md border border-white/5 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-zinc-400 transition duration-300 ${colors.tag}`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </ParallaxSection>
    </section>
  );
}
