export function About() {
  return (
    <section className="editorial-section page-shell about-section" id="about">
      <div className="about-grid">
        <div className="about-heading" data-reveal="left">
          <p className="section-kicker">About</p>
          <h2>
            From checking records to building a CRM.
          </h2>
        </div>

        <figure
          className="about-workspace"
          data-parallax
          data-parallax-speed="1.1"
          data-tilt
        >
          <img
            src="/assets/sean-beach-portrait.webp"
            alt="Sean John Camara on a beach at sunset"
            width="1122"
            height="1402"
            loading="lazy"
            decoding="async"
          />
        </figure>

        <div className="about-copy" data-reveal="right">
          <p>
            At Primehomes, I checked unit records and resolved conflicts in
            availability. I built Reserve Desk around that work so I could
            look up units, track follow-ups, and check imported leads in one place.
          </p>
          <p>
            At Concentrix, I checked Seller Central records and documented how
            cases were resolved. In my web and Android projects, I carry that
            attention to records into validation, testing, and error handling.
          </p>
        </div>
      </div>
    </section>
  );
}
