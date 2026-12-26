import { useState } from "react";
import { Pause, Play, CodeXml } from "lucide-react";

const techStack = [
  "React",
  "JavaScript",
  "TypeScript",
  "Node.js",
  "Tailwind CSS",
  "MongoDB",
  "MySQL",
  "Python",
  "C++",
  "Git",
  "Express.js",
  "Three.js",
  "GSAP",
  "Framer Motion",
];

export default function TechMarquee() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="tech-banner" role="group" aria-label="Technologies">
      <div className="tech-window">
        <div className="animate-marquee" data-paused={paused}>
          {[0,1].map(copy => (
            <ul key={copy} aria-hidden={copy === 1}>
              {techStack.map(name => <li key={name}><CodeXml size={17} aria-hidden="true" />{name}</li>)}
            </ul>
          ))}
        </div>
      </div>
      <button className="round-control" type="button" onClick={() => setPaused(!paused)}
        aria-label={paused ? "Play technologies" : "Pause technologies"}>
        {paused ? <Play size={16}/> : <Pause size={16}/>}
      </button>
    </div>
  );
}
