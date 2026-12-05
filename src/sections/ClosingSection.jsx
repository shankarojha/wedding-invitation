import AlponaBorderEdge from "../components/svg/AlponaBorderEdge";
import AlponaMandalaSvg from "../components/svg/AlponaMandalaSvg";
import AlponaShankhaSvg from "../components/svg/AlponaShankhaSvg";
import { formatDate, wedding } from "../data/wedding";

export default function ClosingSection() {
  return (
    <footer className="closing-section" id="closing" aria-labelledby="closing-title">
      <AlponaMandalaSvg
        className="closing-alpana"
        color="rgba(255, 253, 248, 0.9)"
        accent="#C9181E"
      />
      <AlponaShankhaSvg
        className="closing-conch"
        color="rgba(244, 230, 212, 0.9)"
      />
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
      <AlponaBorderEdge
        className="section-bottom-border section-bottom-border--dark"
        color="rgba(255, 253, 248, 0.85)"
      />
    </footer>
  );
}
