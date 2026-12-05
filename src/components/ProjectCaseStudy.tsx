import { Fragment } from "react";
import type { Project } from "../data/projects";
import { ProjectMedia } from "./ProjectMedia";
import dimensions from "../data/media.json";

const imageSizes: Record<string, { width: number; height: number }> = dimensions;

export function ProjectCaseStudy({
  project,
  projects,
}: {
  project: Project;
  projects: Project[];
}) {
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const previous = projects[(index - 1 + projects.length) % projects.length];
  return (
    <article className="case-study">
      <header className="case-header page-shell">
        <a
          className="text-link case-back"
          href={`/#project-${project.visual}`}
        >
          ← Return to work
        </a>
        <p className="section-kicker">
          Case study / {String(index + 1).padStart(2, "0")} / {project.type}
        </p>
        <h1>{project.title}</h1>
        <p className="case-deck">{project.summary}</p>
        <p className="project-role">{project.role}</p>
        {project.evidence && (
          <dl className="case-evidence" aria-label="Reserve Desk overview">
            <div>
              <dt>Problem</dt>
              <dd>
                Unit availability needed checking, and repeat imports could
                create duplicate lead records.
              </dd>
            </div>
            <div>
              <dt>What I built and tested</dt>
              <dd>
                I built inventory and lead tools and added automated checks for
                pricing, offline behavior, and sales workflows.
              </dd>
            </div>
            <div>
              <dt>Duplicate-lead test</dt>
              <dd>{project.evidence}</dd>
            </div>
          </dl>
        )}
      </header>
      <div className="case-cover dark-surface">
        <div className="page-shell">
          {project.evidence ? (
            <a
              className="case-cover-link"
              href={project.imageUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open full-size Reserve Desk demo capture (opens in a new tab)"
            >
              <ProjectMedia key={project.visual} project={project} priority wide />
            </a>
          ) : (
            <ProjectMedia key={project.visual} project={project} priority wide />
          )}
          <p className="image-caption">
            {project.imageCaption ?? `${project.title} / Interface overview`}
          </p>
        </div>
      </div>
      <div className="case-details page-shell">
        <dl className="case-meta">
          <div>
            <dt>Context</dt>
            <dd>{project.context}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{project.status}</dd>
          </div>
        </dl>
        <div className="case-links">
          {project.links.map((link) => (
            <a
              className={link.kind === "demo" ? "button-primary" : "text-link"}
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label} <span aria-hidden="true">↗</span>
            </a>
          ))}
          {project.unavailableDemo && <p>{project.unavailableDemo}</p>}
        </div>
      </div>
      <div className="case-narrative page-shell">
        <aside className="case-contents">
          <p className="section-kicker">Inside the project</p>
          <nav aria-label="Case study contents">
            <a href="#problem">Problem</a>
            <a href="#approach">Approach</a>
            {project.gallery?.some((shot) => shot.heading) && (
              <a href="#walkthrough">Walkthrough</a>
            )}
            <a href="#implementation">Implementation</a>
            <a href="#delivery">Delivery & lessons</a>
          </nav>
        </aside>
        <div className="case-story">
          <section id="problem">
            <p className="section-kicker">01 / Context</p>
            <h2>The problem to solve.</h2>
            <p>{project.caseStudy.problem}</p>
          </section>
          <section id="approach">
            <p className="section-kicker">02 / Approach</p>
            <h2>From need to interface.</h2>
            <p>{project.caseStudy.solution}</p>
            <h3>What I built</h3>
            <ul>
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          {project.gallery && (
            <div id="walkthrough" className={project.visual === "viora" ? "phone-walkthrough" : undefined}>
              {project.gallery.map((shot) => {
                const size = imageSizes[shot.src];
                const portrait = size && size.height > size.width;
                const narrow = project.visual === "shelflife" || portrait;
                return (
                  <Fragment key={shot.src}>
                    {shot.heading && <h3>{shot.heading}</h3>}
                    <figure className={narrow ? "case-gallery case-gallery-phone" : "case-gallery"}>
                      <a
                        href={shot.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open full-size ${shot.caption}`}
                      >
                        <img
                          src={shot.src}
                          alt={shot.alt}
                          loading="lazy"
                          decoding="async"
                          width={size?.width}
                          height={size?.height}
                        />
                      </a>
                      <figcaption>
                        {shot.caption}
                        <span>Open full size ↗</span>
                      </figcaption>
                    </figure>
                  </Fragment>
                );
              })}
            </div>
          )}
          <section id="implementation">
            <p className="section-kicker">03 / Implementation</p>
            <h2>How it fits together.</h2>
            <p>{project.caseStudy.architecture}</p>
            <h3>Technologies</h3>
            <ul className="tech-list">
              {project.tech.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
            <h3>Decisions that shaped the build</h3>
            <ul>
              {project.caseStudy.decisions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h3>Challenges</h3>
            <ul>
              {project.caseStudy.challenges.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section id="delivery">
            <p className="section-kicker">04 / Delivery & lessons</p>
            <h2>Built, tested, and still learning.</h2>
            <h3>Testing</h3>
            <p>{project.caseStudy.testing}</p>
            <h3>Deployment</h3>
            <p>{project.caseStudy.deployment}</p>
            <h3>What I took forward</h3>
            <ul>
              {project.caseStudy.lessons.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {project.caseStudy.limitation && (
              <aside className="case-limitation">
                <h3>Scope & remaining work</h3>
                <p>{project.caseStudy.limitation}</p>
              </aside>
            )}
          </section>
        </div>
      </div>
      <nav className="case-pagination page-shell" aria-label="Browse projects">
        <a href={`/work/${previous.visual}/`}>
          <span className="mono">← Previous project</span>
          <strong>{previous.title}</strong>
        </a>
        <a href={`/work/${next.visual}/`}>
          <span className="mono">Next project ↗</span>
          <strong>{next.title}</strong>
        </a>
      </nav>
    </article>
  );
}
