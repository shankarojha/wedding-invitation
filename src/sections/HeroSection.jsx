import AlponaBorderEdge from "../components/svg/AlponaBorderEdge";
import AlponaHalfBorderSvg from "../components/svg/AlponaHalfBorderSvg";
import AlponaMandalaSvg from "../components/svg/AlponaMandalaSvg";
import AnimatedBengaliArt from "../components/svg/AnimatedBengaliArt";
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
      <AlponaMandalaSvg
        className="hero-alpana hero-alpana--one"
        color="rgba(255, 253, 248, 0.9)"
        accent="#C9181E"
      />
      <AlponaMandalaSvg
        className="hero-alpana hero-alpana--two"
        color="rgba(255, 253, 248, 0.9)"
        accent="#C9181E"
      />
      <AlponaHalfBorderSvg
        className="hero-half-border hero-half-border--left"
        color="rgba(255, 253, 248, 0.78)"
      />
      <AlponaHalfBorderSvg
        className="hero-half-border hero-half-border--right"
        color="rgba(255, 253, 248, 0.78)"
      />

      <div className="hero-content">
        <p className="hero-bengali" data-hero-line>
          {wedding.content.bengaliBlessing}
        </p>
        <p className="hero-overline" data-hero-line>
          A Bengali Wedding Invitation
        </p>
        <h1 id="hero-title" className="hero-names" tabIndex="-1">
          <span className="hero-name-row hero-name-row--bride" data-hero-line>
            <span className="hero-crown hero-crown--mukut" aria-hidden="true">
              <AnimatedBengaliArt name="mukut" immediate />
            </span>
            <span className="hero-name-text">{wedding.couple.bride}</span>
          </span>
          <i data-hero-line aria-label="and">
            &amp;
          </i>
          <span className="hero-name-row hero-name-row--groom" data-hero-line>
            <span className="hero-name-text">{wedding.couple.groom}</span>
            <span className="hero-crown hero-crown--topor" aria-hidden="true">
              <AnimatedBengaliArt name="topor" immediate />
            </span>
          </span>
        </h1>
        <p className="hero-date" data-hero-line>
          {formatDate(wedding.dates.wedding)}
        </p>
        <a className="hero-scroll" href="#invitation">
          <span>Scroll to explore</span>
          <i aria-hidden="true" />
        </a>
        <div className="hero-kalash" aria-hidden="true">
          <AnimatedBengaliArt name="mangal-ghat" immediate />
        </div>
      </div>

      <AlponaBorderEdge
        className="section-bottom-border section-bottom-border--dark"
        color="rgba(255, 253, 248, 0.85)"
      />
    </section>
  );
}
