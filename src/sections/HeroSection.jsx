import AlpanaMotif from "../components/decorations/AlpanaMotif";
import { GoldBorder, KalashOrnament } from "../components/decorations/BengaliOrnaments";
import { formatDate, wedding } from "../data/wedding";

export default function HeroSection() {
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="hero-backdrop" data-parallax=".1" aria-hidden="true" />
      <div className="hero-vignette" aria-hidden="true" />
      <div className="hero-frame" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <AlpanaMotif className="hero-alpana hero-alpana--one" color="#EBD082" />
      <AlpanaMotif className="hero-alpana hero-alpana--two" color="#EBD082" />
      <KalashOrnament className="hero-kalash" />

      <div className="hero-content">
        <p className="hero-bengali" data-hero-line>
          {wedding.content.bengaliBlessing}
        </p>
        <p className="hero-overline" data-hero-line>
          A Bengali Wedding Invitation
        </p>
        <h1 id="hero-title" className="hero-names" tabIndex="-1">
          <span data-hero-line>{wedding.couple.bride}</span>
          <i data-hero-line aria-label="and">
            &amp;
          </i>
          <span data-hero-line>{wedding.couple.groom}</span>
        </h1>
        <p className="hero-date" data-hero-line>
          {formatDate(wedding.dates.wedding)}
        </p>
        <a className="hero-scroll" href="#invitation">
          <span>Scroll to explore</span>
          <i aria-hidden="true" />
        </a>
      </div>

      <GoldBorder className="section-bottom-border" />
    </section>
  );
}
