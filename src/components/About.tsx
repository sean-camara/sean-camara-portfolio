export function About() {
  return (
    <section className="page-shell editorial-section about-section" id="about">
      <img
        src="/assets/sean-beach-portrait.webp"
        alt="Sean on the beach at sunset"
        width="1122"
        height="1402"
        loading="lazy"
        decoding="async"
      />
      <div>
        <h2>About me</h2>
        <p className="about-lead">
          I like to start with the part of a job someone has to double-check.
        </p>
        <p>
          In property sales, that meant checking whether a unit was still
          available before talking to a buyer. Building my own CRM gave me a way
          to put that answer next to the inquiry.
        </p>
        <p>
          That’s also how I learn. When I tried building a pantry tracker for
          Android, I had a different question. How much of a grocery receipt
          could I turn into a list without making someone type it all in?
        </p>
        <a className="text-link" href="/work/shelflife/#implementation">
          Inside ShelfLife ↗
        </a>
      </div>
    </section>
  );
}
