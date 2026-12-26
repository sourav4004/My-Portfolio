// Layered ridge lines keep the illustration crisp at every card size.
export default function Srinagar() {
  return (
    <svg viewBox="0 0 580 192" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="evening-sky" x2="0" y2="1">
          <stop stopColor="#101733" /><stop offset=".5" stopColor="#414c94" /><stop offset="1" stopColor="#80eada" />
        </linearGradient>
        <radialGradient id="moonlight">
          <stop stopColor="#e8faff" stopOpacity=".72" /><stop offset="1" stopColor="#bfa7ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ridge" x2="1" y2="1">
          <stop stopColor="#87eedc"/><stop offset=".55" stopColor="#4174a5"/><stop offset="1" stopColor="#1d3457"/>
        </linearGradient>
        <linearGradient id="lake" x2=".1" y2="1">
          <stop stopColor="#66babd"/><stop offset="1" stopColor="#0b2543"/>
        </linearGradient>
        <path id="pine" d="M0 0-2 6-1 5-4 11-2 10-6 16-3 15-8 23H8L3 15 6 16 2 10 4 11 1 5 2 6Z"/>
      </defs>
      <rect width="580" height="192" fill="url(#evening-sky)" />
      {Array.from({ length: 58 }, (_,i) => (
        <circle key={i} cx={252 + (i * 131) % 335} cy={5 + (i * i * 7) % 83}
          r={i % 4 === 0 ? 1 : .55} fill="#f7fcff" opacity={.38 + .11 * (i % 5)} />
      ))}
      <circle cx="437" cy="58" r="82" fill="url(#moonlight)" />
      <circle cx="437" cy="58" r="23" fill="#cefdf4" />
      <path fill="#6a8fb7" d="m168 132 99-58 41 11 48-26 23 14 17-4 42 24 39-35 33 22 70-28v96H168Z"/>
      <path fill="url(#ridge)" d="M185 139 272 85 303 97 343 76 357 78 387 49 408 76 416 75 445 100 466 83 481 80 517 42 565 80 580 76V147H185Z" />
      <path fill="#243663" d="m387 49 21 27 8-1 29 25-31 24 7-18-29-18 12 2-13-21-11 9Zm130-7 48 38 15-4v34l-35 12-28-45 12 6Z" />
      <path fill="#c3f5ff" d="m359 77 28-28 21 27-15-10 4 11-10-14-8 12 2-9Zm123 3 35-38 30 24-21-11 4 10-13-12-16 22 5-13-13 15Z"/>
      <path fill="#264672" d="m212 131 90-39 20 9 28-9 52 20 27 5 49-22 19 3 40-11 43-18v75H212Z" />
      <path fill="#163354" d="m228 105 87-9 67 22 59 12 58-13 44-20 37 5v44H228Z" />
      <path d="M210 135h370v57H210z" fill="url(#lake)" />
      {Array.from({ length: 21 }, (_,i) => (
        <path key={i} d={`M${428 - (i*5)%16} ${136 + i*2.6}h${10 + (i*13)%30}`} stroke="#9af2ea" opacity=".45" />
      ))}
      <g fill="#0e2439">
        <path d="m420 136 65-11 95-18v28Z"/>
        <path d="m213 115 144 14 61 17-205 9Z"/>
        {Array.from({ length: 34 }, (_,i) => (
          <use key={i} href="#pine" transform={`translate(${474+i*3.4} ${121-i*.92-(i*7)%16}) scale(${.47+(i*7)%16/23})`}/>
        ))}
      </g>
      <g fill="#080f20">
        <path d="M580 137 501 166 437 192H580ZM0 79l436 113H0Z"/>
        {Array.from({ length: 19 }, (_,i) => (
          <use key={i} href="#pine" transform={`translate(${494+i*5} ${158-i*2.7-(i*17)%31}) scale(${.8+(i*17)%31/20})`}/>
        ))}
      </g>
    </svg>
  );
}
