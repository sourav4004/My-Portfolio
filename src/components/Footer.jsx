import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="portfolio-section flex flex-wrap items-center justify-between gap-3 py-8">
      <p className="text-sm text-zinc-400">© {new Date().getFullYear()} Sourav Singh</p>
      <a href="#home" className="inline-flex min-h-11 items-center gap-2 text-sm text-zinc-200 hover:text-emerald-300">
        Back to top <ArrowUp size={17} />
      </a>
    </footer>
  );
}
