import RitualArtwork from "../components/decorations/RitualArtwork";
import { wedding } from "../data/wedding";

export default function TraditionsSection() {
  return (
    <section
      className="traditions-section"
      id="traditions"
      aria-labelledby="traditions-title"
    >
      <div className="traditions-heading" data-reveal>
        <div className="section-index section-index--light">
          02 <span>RITUALS & REVERENCE</span>
        </div>
        <p className="script-line">A story told in moments</p>
        <h2 id="traditions-title">
          A wedding woven
          <br />
          with meaning
        </h2>
        <p className="traditions-intro">
          From the warmth of Aiburobhat and Gaye Holud to the Borjatri’s arrival, each
          gathering carries its own joy. At the ceremony, Saat Paak, Subho Drishti and
          Mala Bodol lead into a new beginning; Sindoor Daan and Bou Bhat mark the
          celebrations that follow.
        </p>
      </div>
      <div className="ritual-list">
        {wedding.traditions.map((ritual, index) => (
          <article
            className={`ritual-row ritual-row--${index % 2 ? "reverse" : "forward"}`}
            key={ritual.id}
            data-reveal
          >
            <div className="ritual-art-wrap">
              <span className="ritual-number">{ritual.number}</span>
              <RitualArtwork motif={ritual.motif} />
              <span className="art-caption">Drawn in celebration</span>
            </div>
            <div className="ritual-copy">
              <p className="eyebrow">{ritual.eyebrow}</p>
              <h3>{ritual.title}</h3>
              <p>{ritual.description}</p>
              {index === 1 && (
                <span className="ritual-footnote">
                  Auspicious beginnings, shared with those we love.
                </span>
              )}
            </div>
          </article>
        ))}
      </div>
      <div className="traditions-endmark" aria-hidden="true">
        <svg viewBox="0 0 48 36" fill="none">
          <path d="M24 31C14 24 9 17 12 10C18 12 22 17 24 24C26 17 30 12 36 10C39 17 34 24 24 31Z" />
          <path d="M5 19C11 19 16 21 20 26M43 19C37 19 32 21 28 26M24 5V30" />
        </svg>
      </div>
    </section>
  );
}
