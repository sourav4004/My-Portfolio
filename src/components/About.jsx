import { useState } from "react";
import { Braces, ChevronDown, GraduationCap, PanelsTopLeft, Server, Workflow } from "lucide-react";
import Spotlight from "./Spotlight";
import Srinagar from "./Srinagar";
import "./about.css";

const areas = [
  {
    title: "Frontend development",
    icon: PanelsTopLeft,
    tools: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML", "CSS"],
    example: "In FormSathi, I use inline checks to help applicants spot mistakes while filling out exam forms.",
  },
  {
    title: "Backend & databases",
    icon: Server,
    tools: ["Node.js", "Express", "NestJS", "PostgreSQL", "MySQL", "MongoDB"],
    example: "In ForgeFlow, I save a snapshot each time a workflow is published. That way, you can see exactly which version produced a result.",
  },
  {
    title: "AI & automation",
    icon: Workflow,
    tools: ["Gemini", "Redis", "BullMQ", "Recharts"],
    example: "I use Gemini in LifeLens AI to suggest habits from daily check-ins. In ForgeFlow, I run AI steps in a background worker.",
  },
  {
    title: "Computer science",
    icon: Braces,
    tools: ["C++", "Python", "JavaScript", "Algorithms", "OOP", "Operating systems", "Networks"],
    example: "I applied graph algorithms in ForgeFlow to check how workflow steps connect and catch problems before publishing.",
  },
];

function Toolkit() {
  const [open, setOpen] = useState(0);
  return (
    <Spotlight className="toolkit">
      <h3>My toolkit</h3>
      {areas.map((area, index) => {
        const expanded = open === index;
        const panel = `area-${index}`;
        return (
          <div className="toolkit-row" key={area.title}>
            <button type="button" aria-expanded={expanded} aria-controls={panel}
              onClick={() => setOpen(expanded ? null : index)}>
              <span className="toolkit-icon"><area.icon size={22} strokeWidth={1.8} aria-hidden="true" /></span>
              {area.title}
              <ChevronDown className="toolkit-caret" size={20} aria-hidden="true" />
            </button>
            <div id={panel} className="toolkit-detail" aria-hidden={!expanded}>
              <div>
                <ul>{area.tools.map(skill => <li key={skill} className="tool">{skill}</li>)}</ul>
                <p>{area.example}</p>
              </div>
            </div>
          </div>
        );
      })}
    </Spotlight>
  );
}

export default function About() {
  return (
    <section id="about" className="portfolio-section">
      <div className="bio">
        <p className="section-label mb-4">Profile</p>
        <h2>About <em>me.</em></h2>
        <p className="section-copy">
          I’m <strong>Sourav Singh</strong>, a computer science student at <strong>NIT Srinagar</strong>.
          I like building tools that make complicated tasks easier to follow.
        </p>
        <p className="section-copy">
          In ForgeFlow, I connected a visual editor to background workers so teams can
          run a workflow, see which steps finished and pinpoint where a run failed.
        </p>
        <div className="education">
          <Srinagar />
          <div className="education-copy">
            <GraduationCap size={30} strokeWidth={1.7} aria-hidden="true" />
            <h3>NIT Srinagar</h3>
            <p>Computer Science &amp; Engineering</p>
          </div>
        </div>
      </div>
      <Toolkit />
    </section>
  );
}
