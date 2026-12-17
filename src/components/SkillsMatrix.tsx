import { useState } from "react";
import type { SkillGroup } from "../data/projects";

function SkillIcons({ skills }: Pick<SkillGroup, "skills">) {
  const [active, setActive] = useState<string>();
  return (
    <ul className="skill-tags">
      {skills.map((skill, index) => (
        <li key={skill} style={{ animationDelay: `${index * 65}ms` }}>
          <button
            type="button"
            aria-label={skill}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setActive(skill);
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse") setActive(undefined);
            }}
            onFocus={() => setActive(skill)}
            onBlur={() => setActive(undefined)}
            onClick={() => setActive(skill)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setActive(undefined);
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <use
                href={`/assets/skill-icons.svg#${skill.toLowerCase().replace(/[ .]/g, "-")}`}
              />
            </svg>
            {active === skill && (
              <span className="skill-label" aria-hidden="true">
                {skill}
              </span>
            )}
          </button>
        </li>
      ))}
    </ul>
  );
}

export function SkillsMatrix({ groups }: { groups: SkillGroup[] }) {
  return (
    <section
      className="editorial-section page-shell skills-section"
      id="skills"
    >
      <div className="section-heading">
        <h2>Capabilities</h2>
      </div>
      <div className="skills-list">
        {groups.map((group) => (
          <article className="skill-row" key={group.label}>
            <div className="skill-title">
              <h3>{group.label}</h3>
              <p>{group.evidence.description}</p>
              {group.evidence.href && (
                <div className="skill-links">
                  {group.related && (
                    <a className="text-link" href={group.related.href}>
                      {group.related.title} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  <a className="text-link" href={group.evidence.href}>
                    {group.evidence.title} <span aria-hidden="true">↗</span>
                  </a>
                </div>
              )}
            </div>
            <SkillIcons skills={group.skills} />
          </article>
        ))}
      </div>
    </section>
  );
}
