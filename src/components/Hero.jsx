import { Component, lazy, Suspense } from "react";
import { ArrowUpRight, Mail, Terminal } from "lucide-react";
import SocialLinks from "./SocialLinks";
import TerminalWindow from "./TerminalWindow";
import "./hero.css";

const Scene = lazy(() => import("./Scene"));

class HeroVisual extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }

  render() {
    if (this.state.failed) return (
      <TerminalWindow filename="~/sourav/profile.js">
        <p className="syntax-keyword">const developer = {"{"}</p>
        <p className="pl-5">name: <span className="syntax-string">"Sourav Singh"</span>,</p>
        <p className="pl-5">role: <span className="syntax-string">"Full-stack developer"</span>,</p>
        <p className="pl-5">skills: [<span className="syntax-string">"React", "Node.js", "Python"</span>]</p>
        <p>{"}"}</p>
      </TerminalWindow>
    );
    return (
      <div className="hero-stage">
        <Suspense fallback={<div className="scene-frame" />}>
          <Scene />
        </Suspense>
      </div>
    );
  }
}

export default function Hero() {
  return (
    <section id="home" tabIndex={-1}>
      <div className="hero-inner">
        <div className="hero-copy">
          <a className="availability" href="#contact"><span />Available for work</a>
          <h1>Hi, I’m <span>Sourav Singh.</span></h1>
          <p className="hero-role"><Terminal aria-hidden="true" />Full-stack developer</p>
          <p className="hero-summary">
            I study computer science at <strong>NIT Srinagar</strong> and build web apps that help people automate workflows, track habits and prepare for exams.
          </p>
          <div className="hero-actions">
            <a className="action primary-action" href="#projects">View projects <ArrowUpRight size={20} /></a>
            <a className="action" href="#contact"><Mail size={18} />Let’s talk</a>
          </div>
          <SocialLinks />
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}
