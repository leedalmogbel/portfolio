import Link from "next/link";
import type { Metadata } from "next";
import Sidebar from "./components/Sidebar";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import { mobileProjects } from "@/lib/data";
import { expertise, profile } from "@/lib/portfolio";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: profile.url,
  sameAs: [profile.github, profile.linkedin],
};

const companies = ["ABS-CBN", "Globe Telecom", "Singapore Airlines", "Hilton Asia Pacific", "Terumo", "Johnson & Johnson"];

export default function Home() {
  const experiments = mobileProjects.filter((project) => project.title.includes("WIP"));

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Sidebar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, "\\u003c") }} />
      <main id="main-content" className="site-shell">
        <About />
        <section className="client-strip" aria-labelledby="clients-title">
          <h2 id="clients-title">Contributed to projects for</h2>
          <ul>{companies.map((company) => <li key={company}>{company}</li>)}</ul>
        </section>
        <Projects />
        <section id="expertise" className="portfolio-section section-anchor" aria-labelledby="expertise-title">
          <div className="section-heading"><div><p className="eyebrow">Capabilities</p><h2 id="expertise-title">Engineering expertise</h2></div></div>
          <div className="expertise-grid">
            {expertise.map((area) => (
              <article className="expertise-card" key={area.title}>
                <h3>{area.title}</h3><p>{area.description}</p>
                <ul className="tags" aria-label="Technologies">{area.technologies.map((tech) => <li key={tech}>{tech}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>
        <Experience />
        <section id="studio" className="portfolio-section section-anchor" aria-labelledby="studio-title">
          <div className="section-heading">
            <div><p className="eyebrow">Independent development</p><h2 id="studio-title">Product studio</h2></div>
            <Link href="/archive" className="text-link">Project archive <span className="arrow-up-right" aria-hidden="true" /></Link>
          </div>
          <p className="section-description">Alongside enterprise work, I develop my own web and mobile applications. Here are the mobile projects listed in my portfolio as works in progress.</p>
          <div className="studio-grid">
            {experiments.map((project) => (
              <article key={project.title} className="studio-card">
                <p className="eyebrow">Mobile · Work in progress</p>
                <h3>{project.title.replace(" / WIP", "")}</h3>
                <ul className="tags" aria-label="Technologies">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>
        <section id="contact" className="contact-section section-anchor" aria-labelledby="contact-title">
          <div><p className="eyebrow">Contact</p><h2 id="contact-title">Let&apos;s build something.</h2><p>For engineering roles, software projects and collaboration, get in touch.</p></div>
          <div className="contact-actions"><a className="button button-primary" href={`mailto:${profile.email}`}>Email me <span className="arrow-up-right" aria-hidden="true" /></a><a href={profile.linkedin} className="button button-outline" target="_blank" rel="noopener noreferrer">LinkedIn <span className="arrow-up-right" aria-hidden="true" /></a></div>
        </section>
      </main>
      <footer className="site-shell site-footer"><span>{profile.name} · Philippines</span><a href="#about">Back to top ↑</a></footer>
    </>
  );
}
