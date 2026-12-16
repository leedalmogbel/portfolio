import Link from "next/link";
import { profile } from "@/lib/portfolio";

export default function About() {
  return (
    <section id="about" className="hero section-anchor" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-name"><span className="status-dot" /> {profile.name} <span className="eyebrow-divider">/</span> Philippines</p>
        <h1 id="hero-title">Senior Software Engineer <span>&amp; Product Builder.</span></h1>
        <p className="hero-intro">I build reliable software across the stack — from complex backend systems and enterprise applications to mobile experiences and independent products.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore my work <span aria-hidden="true">↓</span></a>
          <Link className="button button-outline" href="/resume">View résumé <span className="arrow-up-right" aria-hidden="true" /></Link>
        </div>
        <div className="hero-links">
          <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <span className="arrow-up-right" aria-hidden="true" /></a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span className="arrow-up-right" aria-hidden="true" /></a>
          <a href={`mailto:${profile.email}`}>Email <span className="arrow-up-right" aria-hidden="true" /></a>
        </div>
      </div>
      <aside className="hero-panel" aria-label="Engineering focus">
        <p className="eyebrow">Engineering focus</p>
        <div className="focus-item">
          <span className="focus-icon" aria-hidden="true">&lt;/&gt;</span>
          <div><h2>Backend systems</h2><p>APIs, data models and integrations</p></div>
        </div>
        <div className="focus-item">
          <span className="focus-icon" aria-hidden="true">=</span>
          <div><h2>Enterprise applications</h2><p>Business workflows and cloud services</p></div>
        </div>
        <div className="focus-item">
          <span className="focus-icon" aria-hidden="true">+</span>
          <div><h2>Independent products</h2><p>Ideas, implementation and iteration</p></div>
        </div>
        <p className="hero-panel-footer">Building software professionally since <strong>2017</strong>.</p>
      </aside>
    </section>
  );
}
