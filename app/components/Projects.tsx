import Link from "next/link";
import { featuredProjects } from "@/lib/data";
import { caseStudies, getCaseStudy } from "@/lib/portfolio";

export default function Projects() {
  const selected = caseStudies.map((study) => getCaseStudy(study.slug)!);
  const more = featuredProjects.filter((project) => !caseStudies.some((study) => study.slug === project.slug));

  return (
    <section id="projects" className="portfolio-section section-anchor" aria-labelledby="projects-title">
      <div className="section-heading">
        <div><p className="eyebrow">Portfolio</p><h2 id="projects-title">Selected work</h2></div>
        <Link className="text-link" href="/archive">All projects <span className="arrow-up-right" aria-hidden="true" /></Link>
      </div>
      <div className="project-grid">
        {selected.map(({ project, areas, headline }) => (
          <article key={project.slug} className={`project-card ${project.slug === "hris" ? "project-card-featured" : ""}`}>
            <div className="project-main">
              <p className="eyebrow project-category">{project.category}</p>
              <h3><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3>
              <p className="project-description">{project.description}</p>
              <ul className="tags" aria-label="Technologies">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
              <div className="project-actions">
                <Link className="text-link" href={`/projects/${project.slug}`}>Read case study <span className="arrow-up-right" aria-hidden="true" /></Link>
                {project.link && <a className="text-link secondary-link" href={project.link} target="_blank" rel="noopener noreferrer">Visit site <span className="arrow-up-right" aria-hidden="true" /></a>}
              </div>
            </div>
            <div className={`project-visual visual-${project.slug}`} aria-label={headline}>
              <p className="visual-heading">{headline}</p>
              <ul className="feature-flow">
                {areas.map((area) => (
                  <li key={area.title}>
                    <span className="flow-dot" aria-hidden="true" />
                    <div><strong>{area.title}</strong><span>{area.detail}</span></div>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
      <div className="other-work">
        <h3>Additional enterprise &amp; platform work</h3>
        <div className="other-grid">
          {more.map((project) => (
            <article key={project.slug} className="other-project">
              <p className="eyebrow">{project.category}</p>
              <h4>{project.link ? <a href={project.link} target="_blank" rel="noopener noreferrer">{project.title} <span className="arrow-up-right" aria-hidden="true" /></a> : project.title}</h4>
              <p>{project.description}</p>
              <ul className="tags" aria-label="Technologies">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
