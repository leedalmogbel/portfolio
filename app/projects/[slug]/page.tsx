import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy } from "@/lib/portfolio";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return {
    title: study.project.title,
    description: study.project.description,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: { title: study.project.title, description: study.project.description, type: "article" },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  const { project, headline, challenge, contributions, areas } = study;

  return (
    <main className="site-shell detail-page">
      <Link className="text-link" href="/#projects"><span aria-hidden="true">←</span> Back to selected work</Link>
      <header className="detail-header">
        <p className="eyebrow">{project.category}</p>
        <h1>{project.title}</h1>
        <p className="detail-intro">{project.description}</p>
        <ul className="tags" aria-label="Technologies">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        {project.link && <a className="button button-primary" href={project.link} target="_blank" rel="noopener noreferrer">Visit project <span className="arrow-up-right" aria-hidden="true" /></a>}
      </header>
      <section className="detail-section"><h2>The challenge</h2><p>{challenge}</p></section>
      <section className="detail-section">
        <h2>My contribution</h2>
        <ul className="contribution-list">{contributions.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>
      <section className="detail-section">
        <h2>{headline}</h2>
        <div className="detail-areas">{areas.map((area) => <article className="expertise-card" key={area.title}><h3>{area.title}</h3><p>{area.detail}</p></article>)}</div>
      </section>
      <section className="detail-section">
        <h2>More case studies</h2>
        <ul className="related-projects">{caseStudies.filter((other) => other.slug !== slug).map((other) => {
          const related = getCaseStudy(other.slug)!;
          return <li key={other.slug}><Link className="text-link" href={`/projects/${other.slug}`}>{related.project.title} <span className="arrow-up-right" aria-hidden="true" /></Link></li>;
        })}</ul>
        <Link href="/archive" className="text-link">Browse project archive <span className="arrow-up-right" aria-hidden="true" /></Link>
      </section>
    </main>
  );
}
