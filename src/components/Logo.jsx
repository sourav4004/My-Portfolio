export default function Logo({ onClick }) {
  return (
    <a className="portfolio-brand" href="#home" aria-label="Portfolio" onClick={onClick}>
      <svg aria-hidden="true" width="39" height="42" viewBox="0 0 40 44">
        <defs>
          <linearGradient id="top-facet" x1="0" x2=".8" y1="0" y2="1">
            <stop stopColor="#b4ffe5" /><stop offset="1" stopColor="#20e8b0" />
          </linearGradient>
          <linearGradient id="edge-facet" x1="0" x2="1" y1=".5" y2=".5">
            <stop stopColor="#0bcc9a" /><stop offset=".5" stopColor="#00ac8a" />
            <stop offset=".5" stopColor="#04846e" /><stop offset="1" stopColor="#04554c" />
          </linearGradient>
        </defs>
        {[18, 9, 0].map(y => (
          <g key={y} transform={`translate(0 ${y})`}>
            <path fill="url(#edge-facet)" d="M2 10h36v5L20 25 2 15Z" />
            <path fill="url(#top-facet)" d="m2 10 18-9 18 9-18 10Z" />
            <path d="m2 10 18 10 18-10" fill="none" stroke="#9dffe4" strokeWidth=".8" />
          </g>
        ))}
        <path d="m17 8-5 2.5 5 2.5m6-5 5 2.5-5 2.5" stroke="#065347" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
      <span>Portfolio<span className="text-emerald-300">.</span></span>
    </a>
  );
}
