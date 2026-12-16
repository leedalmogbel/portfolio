import Link from "next/link";
import type { Metadata } from "next";
import { archiveProjects, mobileProjects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Project archive",
  description: "Web, mobile, enterprise and independent software projects by Waleed Almogbel.",
  alternates: { canonical: "/archive" },
};

export default function ArchivePage() {
  const allProjects = [...archiveProjects, ...mobileProjects].sort(
    (a, b) => Number(b.year) - Number(a.year)
  );

  return (
    <main className="site-shell detail-page">
      <Link href="/#projects" className="text-link"><span aria-hidden="true">←</span> Back to selected work</Link>
      <header className="detail-header">
        <h1>Project archive</h1>
        <p className="detail-intro">A collection of web, mobile and enterprise projects from my career and independent development.</p>
      </header>
      <ul className="archive-list">
        {allProjects.map((project) => (
          <li key={`${project.year}-${project.title}`} className="archive-row">
            <p className="experience-date">{project.year}</p>
            <div>
              <h2>{project.title}</h2>
              <p className="archive-role">{project.role === "Fullstack" ? "Full-stack" : project.role}</p>
              <ul className="tags" aria-label="Technologies">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
            </div>
            {project.link && <a className="text-link" href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.title}`}>Visit project <span className="arrow-up-right" aria-hidden="true" /></a>}
          </li>
        ))}
      </ul>
    </main>
  );
}
