import test from "node:test";
import assert from "node:assert/strict";
import { experiences, featuredProjects, archiveProjects } from "../lib/data";
import { caseStudies, getCaseStudy, profile } from "../lib/portfolio";
import sitemap from "../app/sitemap";
import robots from "../app/robots";

test("each case study has a unique slug and a corresponding featured project", () => {
  assert.equal(new Set(caseStudies.map(({ slug }) => slug)).size, caseStudies.length);
  assert.equal(new Set(featuredProjects.map(({ slug }) => slug)).size, featuredProjects.length);
  for (const study of caseStudies) {
    const entry = getCaseStudy(study.slug);
    assert.ok(entry);
    assert.ok(entry.project.description.trim());
    assert.ok(entry.contributions.length > 0);
    assert.ok(entry.areas.length > 0);
  }
  assert.equal(getCaseStudy("unknown-project"), undefined);
});

test("HRIS remains a featured project and is included in the archive", () => {
  const hris = featuredProjects.find(({ slug }) => slug === "hris");
  assert.ok(hris);
  assert.equal(hris.link, archiveProjects.find(({ title }) => title === "HRIS")?.link);
});

test("Hilton's link cannot point to the Singapore Airlines site", () => {
  const hilton = featuredProjects.find(({ slug }) => slug === "hilton");
  const singapore = featuredProjects.find(({ slug }) => slug === "singapore-airlines");
  assert.ok(hilton?.link);
  assert.ok(singapore?.link);
  assert.equal(new URL(hilton.link).hostname, "asiapac.hilton.com");
  assert.notEqual(new URL(hilton.link).hostname, new URL(singapore.link).hostname);
});

test("experience entries have distinct descriptions, and EIEV describes event registration", () => {
  assert.equal(new Set(experiences.map(({ description }) => description)).size, experiences.length);
  const eiev = experiences.find(({ company }) => company === "Emirates International Endurance Village");
  assert.match(eiev?.description ?? "", /event registration/i);
});

test("Doshmate has the same HTTPS link in the archive and featured work", () => {
  const featured = featuredProjects.find(({ slug }) => slug === "doshmate");
  const archived = archiveProjects.find(({ title }) => title === "Doshmate");
  assert.ok(featured);
  assert.ok(featured.link?.startsWith("https://"));
  assert.equal(featured.link, archived?.link);
});

test("sitemap and robots cover the public routes and canonical host", () => {
  const urls = new Set(sitemap().map(({ url }) => url));
  for (const path of ["/", "/archive", "/resume", ...caseStudies.map(({ slug }) => `/projects/${slug}`)]) {
    assert.ok(urls.has(new URL(path, profile.url).toString()));
  }
  assert.equal(robots().sitemap, `${profile.url}/sitemap.xml`);
});
