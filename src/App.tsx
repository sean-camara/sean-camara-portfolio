import { useEffect } from "react";
import { useMotion } from "./components/useMotion";
import { About } from "./components/About";
import { Certifications } from "./components/Certifications";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ProjectShowcase } from "./components/ProjectShowcase";
import { ProjectCaseStudy } from "./components/ProjectCaseStudy";
import { ProfessionalExperience } from "./components/ProfessionalExperience";
import { SkillsMatrix } from "./components/SkillsMatrix";
import { projects, skillGroups } from "./data/projects";

const contactLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sean-john-camara-ab78a3321/",
  },
  {
    label: "Main GitHub",
    href: "https://github.com/sean-camara",
  },
  {
    label: "ApplyPH GitHub",
    href: "https://github.com/potatsukki",
  },
];

export function App({ path = "/" }: { path?: string }) {
  const project = projects.find(
    (entry) => `/work/${entry.visual}` === path.replace(/\/$/, ""),
  );
  const isHome = path === "/";
  useMotion();
  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("entered");
        observer.unobserve(entry.target);
      }
    });
    document
      .querySelectorAll(
        ".project-chapter, .skill-row, .section-heading, .about-section, .case-gallery img, .contact-top, .record, .case-story > section",
      )
      .forEach((node) => {
        observer.observe(node);
      });
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header isHome={isHome} />
      <div id="page-content">
        <main id="main-content" tabIndex={-1}>
          {isHome ? (
            <>
              <Hero />
              <ProjectShowcase projects={projects} />
              <ProfessionalExperience />
              <SkillsMatrix groups={skillGroups} />
              <About />
              <Certifications />
            </>
          ) : project ? (
            <ProjectCaseStudy project={project} projects={projects} />
          ) : (
            <section className="page-shell not-found">
              <p className="mono">Error 404</p>
              <h1>Page not found.</h1>
              <a className="button-primary" href="/#projects">
                View selected work ↗
              </a>
            </section>
          )}
          <Contact contactLinks={contactLinks} />
        </main>
        <Footer />
      </div>
    </>
  );
}
