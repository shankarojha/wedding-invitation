import AlpanaMotif from "../components/decorations/AlpanaMotif";
import { GoldBorder, KalashOrnament } from "../components/decorations/BengaliOrnaments";
import { wedding } from "../data/wedding";
import { formatDate } from "../data/wedding";
import { GroomTopor } from "./BengaliMotifs";

export default function HeroSection() {
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="hero-backdrop" data-parallax=".12" aria-hidden="true" />
      <div className="hero-vignette" aria-hidden="true" />
      <div className="hero-frame" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <AlpanaMotif className="hero-alpana hero-alpana--one" color="#e8d9bd" />
      <AlpanaMotif className="hero-alpana hero-alpana--two" color="#e8d9bd" />
      <GroomTopor className="hero-topor" />
      <KalashOrnament className="hero-kalash" />
      <div className="hero-content">
        <p className="hero-overline" data-hero-line>
          A Bengali wedding celebration
        </p>
        <h1 id="hero-title" className="hero-names" tabIndex="-1">
          <span data-hero-line>{wedding.couple.bride}</span>
          <i data-hero-line aria-label="and">
            &
          </i>
          <span data-hero-line>{wedding.couple.groom}</span>
        </h1>
        <p className="hero-date" data-hero-line>
          {formatDate(wedding.dates.wedding)}
        </p>
        <a className="hero-scroll" href="#invitation">
          <span>Scroll to discover</span>
          <i aria-hidden="true" />
        </a>
      </div>
      <p className="hero-side-note" aria-hidden="true">
        A new story begins
      </p>
      <GoldBorder className="section-bottom-border" />
    </section>
  );
}
