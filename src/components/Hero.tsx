import { ArrowDownToLine, ArrowUpRight } from "lucide-react";

export function Hero() {
  return (
    <section className="hero page-shell" id="home">
      <div className="hero-eyebrow">
        <p>Full-Stack Web & Android Developer</p>
        <span>Quezon City, Philippines</span>
      </div>
      <div className="hero-grid">
        <div className="hero-copy">
          <h1>
            I build and test tools that keep <em>data accurate.</em>
          </h1>
          <p className="hero-statement">
            I build web and Android apps. Available immediately for fully remote,
            non-voice roles in data operations, CRM, QA, or junior development.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="/work/reserve/">
              View Reserve Desk <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <div className="hero-secondary-actions">
              <a href="/Sean_John_Camara_Resume.pdf" download>
                Developer résumé <ArrowDownToLine size={16} aria-hidden="true" />
              </a>
              <a href="/Sean_John_Camara_Data_QA_Resume.pdf" download>
                Data &amp; QA résumé <ArrowDownToLine size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
        <div className="hero-portrait-frame">
          <div className="hero-portrait-depth">
            <img
              src="/assets/sean-profile.webp"
              alt="Sean John Camara"
              width="1122"
              height="1402"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
