import AlpanaMotif from "../components/decorations/AlpanaMotif";
import RitualArtwork from "../components/decorations/RitualArtwork";
import { GoldBorder } from "../components/decorations/BengaliOrnaments";
import { wedding } from "../data/wedding";
import { formatDate } from "../data/wedding";

export default function ClosingSection() {
  return (
    <footer className="closing-section" id="closing" aria-labelledby="closing-title">
      <AlpanaMotif className="closing-alpana" color="#d8c5a5" />
      <RitualArtwork motif="conch" className="closing-conch" />
      <div className="closing-copy" data-reveal>
        <p className="script-line">Until we celebrate together</p>
        <h2 id="closing-title">{wedding.content.closing}</h2>
        <p className="closing-names">
          {wedding.couple.bride} <span>&</span> {wedding.couple.groom}
        </p>
        <time dateTime={wedding.dates.wedding}>{formatDate(wedding.dates.wedding)}</time>
        <span className="closing-rule" aria-hidden="true" />
        <p className="closing-blessing">With love</p>
      </div>
      <a href="#home" className="back-to-top">
        Return to the beginning <span aria-hidden="true">↑</span>
      </a>
      <GoldBorder className="section-bottom-border" />
    </footer>
  );
}
