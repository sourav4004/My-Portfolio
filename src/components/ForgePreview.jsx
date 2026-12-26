import { Braces, Database, Sparkles, Workflow } from "lucide-react";

// Mirrored bundles of traces run under the suspended layers of the processor.
const traces = [
  "M296 190 150 106H96L-15 42",
  "M283 199 156 126H89L-8 70",
  "M264 206 167 150H97L43 119",
  "M241 216 172 176H84L-12 120",
  "M226 227 176 198H76L-8 247",
  "M244 238H140L88 268H-9",
  "M251 250 133 318H68L-7 361",
  "M269 263 123 347H85L-4 399",
  "M280 280 146 357V390L53 444",
  "M304 294 170 371V403L34 482",
  "M321 308 219 367V406L81 486",
  "M338 320 244 374V423L134 487",
  "M355 334 266 385V444L191 487",
];

const ports = [
  { x: 136, y: 101, icon: Braces, color: "#55ffce" },
  { x: 584, y: 101, icon: Sparkles, color: "#c59cff" },
  { x: 115, y: 340, icon: Database, color: "#60deff" },
  { x: 605, y: 340, icon: Workflow, color: "#929dff" },
];

function CrystalLayer({ y, accent, children }) {
  return (
    <g transform={`translate(360 ${y})`}>
      <path d="M-171 0V20Q-171 26-159 33L-19 112Q0 122 19 112L159 33Q171 26 171 20V0"
        fill="url(#forge-edge)" stroke={accent} strokeWidth="1.4" />
      <path d="M-165 20-16 104Q0 112 16 104L165 20" fill="none" stroke={accent}
        strokeWidth="5" filter="url(#forge-bloom)" />
      <path d="M-165 20-16 104Q0 112 16 104L165 20" fill="none" stroke={accent} strokeWidth="1.8" />
      <use href="#forge-plate" fill="url(#forge-glass)" stroke="url(#forge-rim)" strokeWidth="2.2"/>
      <use href="#forge-plate" transform="scale(.91)" fill="none" stroke={accent} strokeOpacity=".54" />
      {children}
    </g>
  );
}

export default function ForgePreview() {
  return (
    <svg className="forge-art" viewBox="0 0 720 480" aria-hidden="true">
      <defs>
        <pattern id="forge-grid" width="64" height="36" patternUnits="userSpaceOnUse">
          <path d="m0 0 64 36M0 36 64 0" stroke="#86b9ff" opacity=".11" strokeWidth=".8" />
          <circle cx="32" cy="18" r="1.3" fill="#a0c8ff" opacity=".24" />
        </pattern>
        <linearGradient id="forge-rim" x2="1" y2=".28">
          <stop stopColor="#43ffc7"/><stop offset=".46" stopColor="#abffff" />
          <stop offset=".74" stopColor="#799dff"/><stop offset="1" stopColor="#dbadff"/>
        </linearGradient>
        <linearGradient id="forge-edge">
          <stop stopColor="#14515f"/><stop offset=".16" stopColor="#092236"/>
          <stop offset=".46" stopColor="#105678"/><stop offset=".5" stopColor="#62caff"/>
          <stop offset=".54" stopColor="#363b91"/><stop offset=".9" stopColor="#14103d"/>
          <stop offset="1" stopColor="#724cc7"/>
        </linearGradient>
        <linearGradient id="forge-glass" x2=".93" y2=".5">
          <stop stopColor="#287e84"/><stop offset=".44" stopColor="#132b47"/>
          <stop offset=".76" stopColor="#171939"/><stop offset="1" stopColor="#352667"/>
        </linearGradient>
        <linearGradient id="forge-letter" x1="0" y1="0" x2=".4" y2="1">
          <stop stopColor="#eefffc"/><stop offset=".35" stopColor="#76ffdf"/><stop offset="1" stopColor="#11b5e5"/>
        </linearGradient>
        <linearGradient id="forge-second" x2=".25" y2="1">
          <stop stopColor="#ccfcff"/><stop offset=".5" stopColor="#8eabff"/><stop offset="1" stopColor="#ae66ff"/>
        </linearGradient>
        <filter id="forge-bloom" x="-60%" y="-70%" width="220%" height="240%">
          <feGaussianBlur stdDeviation="6"/>
        </filter>
        <path id="forge-plate" d="M-159-13-19-92Q0-102 19-92L159-13Q183 0 159 13L19 92Q0 102-19 92L-159 13Q-183 0-159-13Z"/>
        <path id="forge-f" d="M-52-43H17L2-24H-36L-43-9H-8L-23 10H-52L-68 44H-91Z"/>
        <g id="forge-lines">
          {traces.map((d, i) => (
            <g key={d}>
              <path d={d} opacity={i % 3 === 0 ? .78 : .35} />
              {i % 3 === 1 && <path d={d} pathLength="100" strokeDasharray="6 94" strokeWidth="2.6"
                className="flow-pulse" style={{ animationDelay: `-${i * .7}s` }} />}
            </g>
          ))}
          {[[43,119],[84,176],[76,198],[140,238],[68,318],[170,403],[219,406],[266,444]].map(([x,y]) => (
            <circle key={x} cx={x} cy={y} r="3.4" fill="#0b1630" />
          ))}
        </g>
      </defs>
      <rect width="720" height="480" fill="url(#forge-grid)" />
      <g fill="none" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round">
        <use href="#forge-lines" stroke="#39ddcd" />
        <use href="#forge-lines" transform="translate(720) scale(-1 1)" stroke="#a386ff"/>
        <use href="#forge-plate" transform="translate(360 258) scale(1.48)" stroke="url(#forge-rim)" opacity=".38" />
        <use href="#forge-plate" transform="translate(360 258) scale(1.58)" stroke="url(#forge-rim)" opacity=".5" strokeDasharray="1 7"/>
      </g>
      <CrystalLayer y={273} accent="#9971ff" />
      <CrystalLayer y={230} accent="#54d4ff" />
      <g className="forge-lid">
        <CrystalLayer y={182} accent="#64ffe3">
          <use href="#forge-plate" transform="scale(.82)" fill="#030c1f" stroke="#a1f5ff" strokeOpacity=".32"/>
          <g transform="translate(6 -3) skewY(-8)">
            <g filter="url(#forge-bloom)" opacity=".65" fill="url(#forge-rim)">
              <use href="#forge-f"/><use href="#forge-f" x="69"/>
            </g>
            <use href="#forge-f" y="6" fill="#087080"/>
            <use href="#forge-f" x="69" y="6" fill="#5532a4"/>
            <use href="#forge-f" fill="url(#forge-letter)"/>
            <use href="#forge-f" x="69" fill="url(#forge-second)"/>
          </g>
        </CrystalLayer>
      </g>
      {ports.map(port => (
        <g key={port.x} transform={`translate(${port.x} ${port.y})`} color={port.color}>
          <circle r="38" fill="currentColor" opacity=".15" filter="url(#forge-bloom)" />
          <path d="M-35-14 0-34 35-14V26L0 46-35 26Z" fill="#0a1730" stroke="currentColor" opacity=".7"/>
          <path d="M-35-20 0-40 35-20V20L0 40-35 20Z" fill="#101931" stroke="currentColor" strokeWidth="1.6"/>
          <path d="M-30-17 0-34 30-17V17L0 34-30 17Z" fill="currentColor" opacity=".09"/>
          <port.icon x="-17" y="-17" width="34" height="34" strokeWidth="1.75"/>
        </g>
      ))}
    </svg>
  );
}
