import { motion } from "framer-motion";
import TypingEffect from "./TypingEffect";
import TerminalWindow from "./TerminalWindow";
import ResumeButton from "./ResumeButton";

const stats = [
  { value: "10+", label: "Projects", icon: "📦" },
  { value: "6+", label: "Languages", icon: "⌨️" },
  { value: "100%", label: "Commitment", icon: "⚡" },
];

const roles = [
  "Ship Fast.",
  "Look Stunning.",
  "Scale Globally.",
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-28 md:px-12 xl:px-20"
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/3 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-emerald-500/8 blur-[120px]" />
        <div className="absolute right-0 top-20 h-64 w-64 rounded-full bg-violet-600/10 blur-[100px]" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        {/* Left Content */}
        <div className="relative z-10">
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3 rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-4 py-2 font-mono text-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="text-emerald-400">status:</span>
            <span className="text-zinc-300">available_for_work</span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.8 }}
            className="mt-8 text-4xl font-bold leading-[1.08] tracking-tight md:text-6xl xl:text-7xl"
          >
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent glow-text-emerald">
              Sourav
            </span>
            <br />
            <span className="mt-2 inline-block text-2xl font-medium text-zinc-400 md:text-3xl xl:text-4xl">
              I craft digital experiences that
            </span>
            <br />
            <span className="mt-1 inline-block font-mono text-3xl font-semibold md:text-5xl xl:text-6xl">
              <TypingEffect
                texts={roles}
                className="bg-gradient-to-r from-emerald-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent glow-text-emerald"
              />
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mt-8 max-w-xl text-lg leading-8 text-zinc-400"
          >
            Full-stack developer &amp; CSE student at{" "}
            <span className="font-medium text-zinc-200">NIT Srinagar</span>.
            I build intelligent, production-ready web apps — from AI wellness
            trackers to exam prep tools — with clean code and an eye for detail.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.8 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <ResumeButton />

            <a
              href="#contact"
              className="flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-8 py-4 font-mono text-sm text-zinc-300 backdrop-blur-xl transition hover:border-emerald-500/30 hover:bg-white/[0.06] hover:text-white"
            >
              ./contact.sh
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-14 grid max-w-lg grid-cols-3 gap-3"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="glass-card rounded-xl px-4 py-4 transition duration-300"
              >
                <p className="font-mono text-2xl font-bold text-emerald-400">
                  {stat.value}
                </p>
                <p className="mt-1 font-mono text-xs text-zinc-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right — Terminal */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="relative hidden lg:block"
        >
          <TerminalWindow filename="~/sourav/profile.js" className="scanlines">
            <div className="space-y-1">
              <p>
                <span className="syntax-keyword">const</span>{" "}
                <span className="syntax-function">developer</span>{" "}
                <span className="text-zinc-500">=</span>{" "}
                <span className="text-zinc-500">{"{"}</span>
              </p>
              <p className="pl-4">
                <span className="syntax-property">name</span>
                <span className="text-zinc-500">:</span>{" "}
                <span className="syntax-string">&quot;Sourav Singh&quot;</span>
                <span className="text-zinc-500">,</span>
              </p>
              <p className="pl-4">
                <span className="syntax-property">role</span>
                <span className="text-zinc-500">:</span>{" "}
                <span className="syntax-string">
                  &quot;Full Stack Developer&quot;
                </span>
                <span className="text-zinc-500">,</span>
              </p>
              <p className="pl-4">
                <span className="syntax-property">location</span>
                <span className="text-zinc-500">:</span>{" "}
                <span className="syntax-string">&quot;NIT Srinagar&quot;</span>
                <span className="text-zinc-500">,</span>
              </p>
              <p className="pl-4">
                <span className="syntax-property">skills</span>
                <span className="text-zinc-500">: [</span>
              </p>
              <p className="pl-8">
                <span className="syntax-string">&quot;React&quot;</span>
                <span className="text-zinc-500">,</span>{" "}
                <span className="syntax-string">&quot;Node.js&quot;</span>
                <span className="text-zinc-500">,</span>
              </p>
              <p className="pl-8">
                <span className="syntax-string">&quot;JavaScript&quot;</span>
                <span className="text-zinc-500">,</span>{" "}
                <span className="syntax-string">&quot;Python&quot;</span>
              </p>
              <p className="pl-4">
                <span className="text-zinc-500">],</span>
              </p>
              <p className="pl-4">
                <span className="syntax-property">passion</span>
                <span className="text-zinc-500">:</span>{" "}
                <span className="syntax-string">
                  &quot;Building elegant solutions&quot;
                </span>
                <span className="text-zinc-500">,</span>
              </p>
              <p className="pl-4">
                <span className="syntax-property">available</span>
                <span className="text-zinc-500">:</span>{" "}
                <span className="syntax-keyword">true</span>
              </p>
              <p>
                <span className="text-zinc-500">{"};"}</span>
              </p>
              <p className="mt-4">
                <span className="syntax-comment">
                  // Ready to collaborate on your next project
                </span>
              </p>
              <p className="mt-2 flex items-center gap-2">
                <span className="text-emerald-400">➜</span>
                <span className="text-zinc-400">npm run</span>
                <span className="cursor-blink text-emerald-400">build</span>
              </p>
            </div>
          </TerminalWindow>

          {/* Floating badges */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-6 top-12 rounded-lg border border-white/10 bg-[#0e0e16]/90 px-3 py-2 font-mono text-xs text-zinc-400 backdrop-blur-xl"
          >
            <span className="text-emerald-400">✓</span> 0 errors
          </motion.div>

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
            className="absolute -right-4 bottom-16 rounded-lg border border-white/10 bg-[#0e0e16]/90 px-3 py-2 font-mono text-xs backdrop-blur-xl"
          >
            <span className="text-violet-400">main</span>
            <span className="text-zinc-600"> • </span>
            <span className="text-zinc-400">up to date</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
