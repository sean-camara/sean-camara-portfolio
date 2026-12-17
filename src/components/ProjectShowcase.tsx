import { ArrowUpRight } from "lucide-react";
import { featuredProjectKinds, type Project } from "../data/projects";
import { ProjectMedia } from "./ProjectMedia";

function Feature({ project, number }: { project: Project; number: number }) {
  const demo = project.links.find((link) => link.kind === "demo");
  return (
    <article
      className={`project-chapter chapter-${project.visual}`}
      id={`project-${project.visual}`}
    >
      <div className="chapter-images">
        <ProjectMedia project={project} />
      </div>
      <div className="chapter-story">
        <p className="mono">
          <span>0{number}</span> / {project.type}
        </p>
        <h3>{project.title}</h3>
        <p className="project-description">{project.summary}</p>
        {project.evidence && (
          <p className="project-evidence">
            <strong>Duplicate-lead test</strong> {project.evidence}
          </p>
        )}
        <p className="project-stack">{project.tech.slice(0, 3).join(" · ")}</p>
        <div className="project-actions">
          <a
            className="text-link"
            href={`/work/${project.visual}/`}
            aria-label={
              project.evidence
                ? "View Reserve Desk"
                : `Read case study: ${project.title}`
            }
          >
            {project.evidence ? "View Reserve Desk" : "Read case study"}{" "}
            <ArrowUpRight aria-hidden="true" size={18} />
          </a>
          {demo && (
            <a href={demo.url} target="_blank" rel="noopener noreferrer">
              Visit site ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectShowcase({ projects }: { projects: Project[] }) {
  const featured = projects.filter((project) =>
    featuredProjectKinds.includes(project.visual),
  );
  const remaining = projects.filter(
    (project) => !featuredProjectKinds.includes(project.visual),
  );
  return (
    <section className="work-section page-shell" id="projects">
      <div className="section-heading">
        <h2>
          Selected <em>work</em>
        </h2>
        <a href="#project-index" className="text-link">
          More projects ↓
        </a>
      </div>
      <div className="featured-projects">
        {featured.map((project, index) => (
          <Feature key={project.visual} project={project} number={index + 1} />
        ))}
      </div>
      <div className="project-index" id="project-index">
        <h3>More projects</h3>
        {remaining.map((project) => (
          <article
            className="index-row"
            key={project.visual}
            id={`project-${project.visual}`}
          >
            <ProjectMedia project={project} />
            <h4>
              <a href={`/work/${project.visual}/`}>{project.title}</a>
            </h4>
            <p>{project.type}</p>
            <span className="mono">{project.tech.slice(0, 2).join(" / ")}</span>
            <ArrowUpRight aria-hidden="true" />
          </article>
        ))}
      </div>
    </section>
  );
}
