export function ProfessionalExperience() {
  return (
    <section
      className="editorial-section page-shell professional-experience-section"
      id="experience"
    >
      <div className="section-heading" data-reveal="split">
        <div>
          <p className="section-kicker">04 / Background</p>
          <h2>
            Experience that
            <br />
            shapes the work.
          </h2>
        </div>
        <p className="section-intro">
          Experience in real estate sales, CRM development, and customer
          support.
        </p>
      </div>

      <article className="professional-record">
        <aside
          className="professional-record-rail"
          aria-label="Employment details"
        >
          <span className="professional-record-number" aria-hidden="true">
            01
          </span>
          <div className="professional-record-meta">
            <span>Employment period</span>
            <strong>2026 · Ended <time dateTime="2026-12">Dec 2026</time></strong>
          </div>
          <div className="professional-record-meta">
            <span>Company</span>
            <strong>The Reserve by Primehomes</strong>
          </div>
        </aside>

        <div className="professional-record-main">
          <header className="professional-record-header">
            <div>
              <p>Real estate sales</p>
              <h3>Executive Property Specialist</h3>
            </div>
          </header>

          <ol className="professional-record-notes">
            <li>
              <span>01</span>
              <p>
                Verified property inventory records and resolved discrepancies
                in unit availability.
              </p>
            </li>
            <li>
              <span>02</span>
              <p>
                Built Reserve Desk, a CRM for tracking unit inventory, preparing
                payment estimates, and exporting PDF reports.
              </p>
            </li>
            <li>
              <span>03</span>
              <p>
                Built a Meta Lead Ads import with a check to prevent repeated
                deliveries from creating duplicate lead records.
              </p>
            </li>
          </ol>
          <a className="text-link" href="/work/reserve/">
            View the Reserve Desk case study <span aria-hidden="true">↗</span>
          </a>
        </div>
      </article>

      <article className="professional-record" data-reveal="row">
        <aside
          className="professional-record-rail"
          aria-label="Employment details"
        >
          <span className="professional-record-number" aria-hidden="true">
            02
          </span>
          <div className="professional-record-meta">
            <span>Employment period</span>
            <time dateTime="2024-03">Mar 2024 — Sep 2024</time>
          </div>
          <div className="professional-record-meta">
            <span>Company</span>
            <strong>Concentrix</strong>
          </div>
        </aside>

        <div className="professional-record-main">
          <header className="professional-record-header">
            <div>
              <p>Customer operations</p>
              <h3>Customer Service Representative</h3>
            </div>
            <span className="professional-record-account">
              Amazon Selling Partner Support
            </span>
          </header>

          <ol className="professional-record-notes">
            <li>
              <span>01</span>
              <p>
                Checked account records and product listings in Seller Central
                while troubleshooting issues for Amazon selling partners.
              </p>
            </li>
            <li>
              <span>02</span>
              <p>
                Documented cases, troubleshooting steps, and resolutions.
              </p>
            </li>
            <li>
              <span>03</span>
              <p>
                Followed standard operating procedures (SOPs) for case handling
                and issue resolution.
              </p>
            </li>
          </ol>
        </div>
      </article>
    </section>
  );
}
