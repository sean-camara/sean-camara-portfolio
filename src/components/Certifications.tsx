import { ArrowUpRight } from "lucide-react";

const certifications = [
  {
    title: "MongoDB Node.js Developer Path",
    type: "Certificate of completion",
    date: "July 22, 2026",
    image: "/assets/optimized/mongodb-nodejs-developer-path.webp",
    href: "/certificates/mongodb-nodejs-developer-path.pdf",
    action: "View certificate",
  },
  {
    title: "Getting Started with MongoDB Atlas",
    type: "Certificate of completion",
    date: "July 22, 2026",
    image: "/assets/optimized/getting-started-mongodb-atlas.webp",
    href: "/certificates/getting-started-mongodb-atlas.pdf",
    action: "View certificate",
  },
  {
    title: "From Relational Model (SQL) to MongoDB's Document Model",
    type: "Verified digital credential",
    date: "July 22, 2026",
    image: "/assets/optimized/mongodb-relational-document-model-showcase.webp",
    href: "https://www.credly.com/badges/8a547771-887a-448e-b7cc-dfc510898241/linked_in_profile",
    action: "Verify on Credly",
  },
];

export function Certifications() {
  return (
    <section
      className="editorial-section page-shell certifications-section"
      id="certifications"
    >
      <div className="section-heading">
        <h2>Credentials</h2>
      </div>

      <div className="certification-grid">
        {certifications.map((certification) => (
          <a
            className="certification-card"
            key={certification.title}
            href={certification.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-description={`${certification.action} (opens in a new tab)`}
          >
            <div className="certification-preview">
              <img
                src={certification.image}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="certification-body">
              <h3>{certification.title}</h3>
              <p>
                {certification.date} · {certification.type}
              </p>
            </div>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  );
}
