import { ArrowUpRight } from "lucide-react";

export function GithubMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .6a11.7 11.7 0 0 0-3.7 22.8c.6.1.8-.25.8-.56v-2.2c-3.25.7-3.94-1.38-3.94-1.38-.53-1.36-1.3-1.72-1.3-1.72-1.07-.73.08-.72.08-.72 1.18.08 1.8 1.2 1.8 1.2 1.04 1.8 2.75 1.28 3.42.98.1-.76.41-1.28.75-1.57-2.6-.3-5.34-1.3-5.34-5.8 0-1.28.46-2.33 1.21-3.15-.12-.3-.52-1.49.12-3.1 0 0 .98-.31 3.22 1.2a11.3 11.3 0 0 1 5.86 0c2.24-1.51 3.22-1.2 3.22-1.2.64 1.61.24 2.8.12 3.1.75.82 1.21 1.87 1.21 3.15 0 4.51-2.74 5.5-5.35 5.79.42.36.8 1.07.8 2.17v3.24c0 .31.21.68.81.56A11.7 11.7 0 0 0 12 .6Z"/>
    </svg>
  );
}

export default function SocialLinks() {
  return (
    <div className="socials">
      <a className="arrow-link" href="https://github.com/sourav4004" target="_blank" rel="noreferrer">
        <GithubMark /> GitHub <ArrowUpRight size={15} />
      </a>
      <a className="arrow-link" href="https://www.linkedin.com/in/sourav-singh-92852a363/" target="_blank" rel="noreferrer">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M3 1h18a2 2 0 012 2v18a2 2 0 01-2 2H3a2 2 0 01-2-2V3a2 2 0 012-2Zm2 8v10h3V9Zm1.5-5a1.75 1.75 0 100 3.5 1.75 1.75 0 000-3.5ZM10 9v10h3v-5.3c0-2.8 3.5-3.1 3.5 0V19h3v-6c0-4.8-4.5-5.1-6.5-3V9Z"/>
        </svg>
        LinkedIn <ArrowUpRight size={15} />
      </a>
    </div>
  );
}
