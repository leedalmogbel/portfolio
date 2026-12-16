import Link from "next/link";
import { experiences } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="portfolio-section section-anchor" aria-labelledby="experience-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Career</p>
          <h2 id="experience-title">Professional experience</h2>
        </div>
        <Link href="/resume" className="text-link">Full résumé <span className="arrow-up-right" aria-hidden="true" /></Link>
      </div>
      <ol className="experience-list">
        {experiences.map((exp) => (
          <li key={exp.company} className="experience-row">
            <p className="experience-date">{exp.period}</p>
            <div>
              <h3>{exp.company}</h3>
              <p className="experience-role">{exp.title}</p>
              <p className="experience-description">{exp.description}</p>
              <ul className="tags" aria-label="Technologies">
                {exp.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
