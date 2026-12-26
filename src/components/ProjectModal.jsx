import { useLayoutEffect, useRef } from "react";
import { ArrowUpRight, ArrowLeft, ArrowRight, X } from "lucide-react";
import { GithubMark } from "./SocialLinks";

export default function ProjectModal({ projects, index, select }) {
  const dialog = useRef(null);
  const project = projects[index];
  useLayoutEffect(() => {
    const node = dialog.current;
    const opener = document.activeElement;
    node.showModal();
    return () => {
      node.close();
      opener?.focus({ preventScroll: true });
    };
  }, []);

  function step(direction) {
    select((index + direction + projects.length) % projects.length);
    dialog.current.scrollTop = 0;
  }

  return (
    <dialog ref={dialog} aria-labelledby="project-name" className="project-modal"
      onCancel={() => select(null)}
      onClick={event => { if (event.target === event.currentTarget) select(null); }}
      onKeyDown={event => {
        if (event.key === "ArrowLeft") step(-1);
        if (event.key === "ArrowRight") step(1);
      }}>
      <div>
        <div className="sticky top-0 z-10 flex items-center gap-2 border-b border-white/10 bg-[#10121bf5] px-3 py-2 backdrop-blur-lg">
          <button aria-label="Previous project" onClick={() => step(-1)}><ArrowLeft size={19} /></button>
          <span className="font-mono text-sm text-zinc-300">{index + 1} / {projects.length}</span>
          <button aria-label="Next project" onClick={() => step(1)}><ArrowRight size={19} /></button>
          <button aria-label="Close project" onClick={() => select(null)} className="ml-auto"><X size={20} /></button>
        </div>
        <div className="p-5 sm:p-8">
          <h3 className="text-3xl font-bold sm:text-4xl" id="project-name" aria-live="polite">{project.title}</h3>
          <div key={project.title} className="project-info">
            <p className="mt-3 leading-7 text-zinc-300">{project.summary}</p>
            <ul className="my-5 flex flex-wrap gap-2">
              {project.tech.map(tool => <li className="tool" key={tool}>{tool}</li>)}
            </ul>
            <dl className="divide-y divide-white/10">
              {project.details.map(([title, text]) => (
                <div key={title} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr]">
                  <dt className="font-semibold text-emerald-300">{title}</dt>
                  <dd className="text-zinc-300">{text}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 flex flex-wrap gap-3">
              {project.live && (
                <a className="action primary-action" href={project.live} target="_blank" rel="noreferrer">
                  Live demo <ArrowUpRight size={18} />
                </a>
              )}
              <a className={project.live ? "action" : "action primary-action"} href={project.github} target="_blank" rel="noreferrer">
                <GithubMark /> Source code
              </a>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
