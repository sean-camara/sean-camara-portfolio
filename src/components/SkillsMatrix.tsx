import type { SkillGroup } from "../data/projects";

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
              <a className="text-link" href={group.evidence.href}>
                {group.evidence.title} <span aria-hidden="true">↗</span>
              </a>
            </div>
            <ul className="skill-tags">
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
