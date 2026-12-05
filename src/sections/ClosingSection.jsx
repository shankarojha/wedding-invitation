import AlpanaMotif from "../components/decorations/AlpanaMotif";
import { GoldBorder } from "../components/decorations/BengaliOrnaments";
import RitualArtwork from "../components/decorations/RitualArtwork";
import { formatDate, wedding } from "../data/wedding";

export default function ClosingSection() {
  return (
    <footer className="closing-section" id="closing" aria-labelledby="closing-title">
      <AlpanaMotif className="closing-alpana" color="var(--gold-light)" />
      <RitualArtwork motif="conch" className="closing-conch" />
      <div className="closing-copy" data-reveal>
        <p className="closing-bengali">শুভ পরিণয় · With love &amp; gratitude</p>
        <h2 id="closing-title">{wedding.content.closing}</h2>
        <p className="closing-names">
          {wedding.couple.bride} <span>&amp;</span> {wedding.couple.groom}
        </p>
        <time dateTime={wedding.dates.wedding}>{formatDate(wedding.dates.wedding)}</time>
        <span className="closing-rule" aria-hidden="true" />
        <a href="#home" className="back-to-top">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
      <GoldBorder className="section-bottom-border" />
    </footer>
  );
}
