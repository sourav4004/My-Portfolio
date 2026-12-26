import { useState } from "react";
import { ArrowUpRight, ArrowLeft, ArrowRight, Expand } from "lucide-react";
import { GithubMark } from "./SocialLinks";
import ProjectModal from "./ProjectModal";
import ForgePreview from "./ForgePreview";
import { useProjectRail } from "./useProjectRail";
import "./projects.css";

const projects = [
  {
    title: "ForgeFlow",
    category: "Workflow automation",
    summary: "A visual workspace for teams to connect data, add a Gemini step and follow each workflow run from input to output.",
    details: [
      ["Visual editor", "Connect inputs, transformations and outputs on a canvas. The editor flags missing connections before you publish."],
      ["Version history", "Publish a snapshot of a workflow so the team can inspect exactly which version ran."],
      ["Execution timeline", "Follow each step, review Gemini responses and see where a failed run stopped."],
    ],
    tech: ["TypeScript", "Next.js", "NestJS", "PostgreSQL", "Redis", "Gemini"],
    github: "https://github.com/sourav4004/ForgeFlow",
  },
  {
    title: "LifeLens AI",
    category: "Health & wellness",
    summary: "A personal dashboard for tracking sleep, habits and productivity, with daily journaling and tailored suggestions.",
    details: [
      ["Daily check-in", "Log sleep and habits alongside journal entries to keep a record of how each day felt."],
      ["Progress over time", "Compare trends in interactive charts and export a report for later."],
      ["Personal insights", "Gemini turns the logged patterns into suggestions for the next day."],
    ],
    tech: ["React", "Express", "Gemini AI", "Recharts", "Tailwind"],
    live: "https://lifelensai-iota.vercel.app/",
    github: "https://github.com/sourav4004/lifelens-ai",
    poster: "/projects/lifelens-ai-poster.png",
  },
  {
    title: "FormSathi",
    category: "Education",
    summary: "An exam assistant that helps applicants fill out government exam forms, catch errors and compare past cutoffs.",
    details: [
      ["Application guidance", "Get step-by-step help with confusing fields on competitive exam forms."],
      ["Error checks", "Review potential mistakes in an application before submitting it."],
      ["Cutoff trends", "Compare previous exam cutoffs to set a target score for preparation."],
    ],
    tech: ["React", "Vite", "Tailwind", "Node.js", "AI"],
    live: "https://form-sathi-mu.vercel.app/",
    github: "https://github.com/sourav4004/formSathi",
    poster: "/projects/formsathi-poster.png",
  },
];

export default function Projects() {
  const [selected, select] = useState(null);
  const { rail, active, go, events } = useProjectRail(projects.length);
  return (
    <section id="projects" className="portfolio-section" aria-label="Selected work" aria-roledescription="carousel">
      <div className="gallery-heading">
        <div>
          <p className="section-label mb-4">Projects</p>
          <h2>Selected <em>work.</em></h2>
        </div>
        <div className="gallery-controls">
          <span aria-live="polite" aria-atomic="true">
            <b>0{active + 1}</b> / 0{projects.length}
            <span className="sr-only">{projects[active].title}</span>
          </span>
          <button type="button" className="round-control" aria-label="Previous project" disabled={!active}
            onClick={() => go(active - 1)}><ArrowLeft size={21} /></button>
          <button type="button" className="round-control" aria-label="Next project" disabled={active === projects.length - 1}
            onClick={() => go(active + 1)}><ArrowRight size={21} /></button>
        </div>
      </div>

      <div className="project-rail" ref={rail} tabIndex={0} role="group" aria-label="Project slides" {...events}>
        {projects.map((project, index) => (
          <article key={project.title} className="project-card" aria-label={project.title}
            aria-roledescription="slide" inert={index !== active}>
            <div className="project-poster">
              {project.poster
                ? <img width="1536" height="1024" src={project.poster} draggable={false} loading="lazy" alt="" />
                : <ForgePreview />}
            </div>
            <div className="project-copy">
              <p className="section-label">{project.category}</p>
              <h3>{project.title}</h3>
              <p className="project-summary">{project.summary}</p>
              <ul className="flex flex-wrap gap-2">
                {project.tech.map(tool => <li className="tool" key={tool}>{tool}</li>)}
              </ul>
              <div className="project-actions">
                <button type="button" aria-haspopup="dialog" aria-label={`Explore ${project.title}`}
                  className="project-open action primary-action" onClick={() => select(index)}>
                  Details <Expand aria-hidden="true" size={16} />
                </button>
                {project.live && (
                  <a className="arrow-link" href={project.live} target="_blank" rel="noreferrer">
                    Live demo <ArrowUpRight size={18} />
                  </a>
                )}
                <a className="arrow-link" href={project.github} target="_blank" rel="noreferrer">
                  <GithubMark /> GitHub
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="gallery-footer">
        <div className="gallery-steps">
          {projects.map((project,index) => (
            <button key={project.title} aria-label={`Show ${project.title}`} aria-current={index === active}
              onClick={() => go(index)} />
          ))}
        </div>
        <a href="https://github.com/sourav4004?tab=repositories" target="_blank" rel="noreferrer" className="arrow-link">
          All repositories <ArrowUpRight size={17} />
        </a>
      </div>
      {selected !== null && <ProjectModal projects={projects} index={selected} select={select} />}
    </section>
  );
}
