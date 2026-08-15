import { useState } from "react";
import { motion } from "framer-motion";
import MagneticButton from "./MagneticButton";

const RESUME_PATH = "/Sourav Resume.pdf";
const RESUME_FILENAME = "Sourav_Singh_Resume.pdf";

export default function ResumeButton() {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = () => {
    setDownloading(true);

    const link = document.createElement("a");
    link.href = RESUME_PATH;
    link.download = RESUME_FILENAME;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => setDownloading(false), 1800);
  };

  return (
    <MagneticButton
      onClick={handleDownload}
      className="group relative overflow-hidden rounded-xl px-8 py-4 font-mono text-sm font-semibold"
    >
      {/* Animated border glow */}
      <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-400 opacity-80" />
      <span className="absolute inset-[1px] rounded-[11px] bg-[#0a0a12]" />

      {/* Shimmer sweep */}
      <motion.span
        animate={{ x: ["-120%", "220%"] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "linear", repeatDelay: 1.2 }}
        className="absolute inset-0 z-[1] w-1/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />

      {/* Pulse ring */}
      <motion.span
        animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0, 0.4] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -inset-1 rounded-xl border border-emerald-400/40"
      />

      {/* Content */}
      <span className="relative z-10 flex items-center justify-center gap-3">
        {/* Icon */}
        <span className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/15 ring-1 ring-emerald-400/30">
          <motion.span
            animate={downloading ? { y: [0, 3, 0] } : { y: [0, -2, 0] }}
            transition={{
              duration: downloading ? 0.4 : 1.6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="text-lg"
          >
            {downloading ? "⬇" : "📄"}
          </motion.span>
        </span>

        <span className="flex flex-col items-start leading-tight">
          <span className="flex items-center gap-2 text-white">
            {downloading ? "Downloading..." : "Download Resume"}
            {!downloading && (
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.4, repeat: Infinity }}
                className="text-emerald-400"
              >
                ↓
              </motion.span>
            )}
          </span>
          <span className="mt-0.5 text-[11px] font-normal text-zinc-500">
            curl -O resume.pdf · PDF
          </span>
        </span>

        {/* Live badge */}
        {!downloading && (
          <span className="hidden rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-1 text-[10px] uppercase tracking-wider text-emerald-400 sm:inline">
            .pdf
          </span>
        )}
      </span>

      {/* Hover glow */}
      <span className="absolute inset-0 z-0 rounded-xl bg-emerald-500/0 shadow-[0_0_40px_rgba(52,211,153,0.35)] transition duration-500 group-hover:bg-emerald-500/10" />
    </MagneticButton>
  );
}
