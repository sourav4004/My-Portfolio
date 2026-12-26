import { CodeXml, GitBranch } from "lucide-react";

export default function StageOrbit() {
  return (
    <div className="stage-orbit" aria-hidden="true">
      <svg viewBox="0 0 600 600" fill="none">
        <defs>
          <linearGradient id="orbit" x2="1" y2="1">
            <stop stopColor="#64ffe3" stopOpacity=".37" />
            <stop offset=".55" stopColor="#657ba6" stopOpacity=".1" />
            <stop offset="1" stopColor="#b69fff" stopOpacity=".4" />
          </linearGradient>
        </defs>
        <g stroke="url(#orbit)" strokeWidth=".8">
          <circle cx="305" cy="300" r="243" />
          <circle cx="305" cy="300" r="264" strokeDasharray="2 9" />
          <ellipse cx="305" cy="295" rx="292" ry="140" transform="rotate(-26 305 295)" />
        </g>
        {[[108,157],[206,78],[566,223],[56,389],[148,486],[522,411]].map(([x,y], i) => (
          <g key={x} fill={i % 2 ? "#53edc5" : "#aca2ff"}>
            <circle cx={x} cy={y} r="6" opacity=".1" />
            <circle cx={x} cy={y} r="2" />
          </g>
        ))}
      </svg>
      <span className="stage-tool react">
        <svg viewBox="-12 -12 24 24" fill="none" stroke="currentColor">
          <circle r="2" fill="currentColor" stroke="none"/>
          {[0,60,120].map(angle => <ellipse key={angle} rx="11" ry="4.35" transform={`rotate(${angle})`} />)}
        </svg>
      </span>
      <span className="stage-tool code"><CodeXml /></span>
      <span className="stage-tool git"><GitBranch /></span>
    </div>
  );
}
