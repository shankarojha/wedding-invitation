import { RotateCw } from "lucide-react";
import { GoldBorder } from "../components/decorations/BengaliOrnaments";
import AnimatedBengaliArt from "../components/svg/AnimatedBengaliArt";
import { wedding } from "../data/wedding";

function RitualVisual({ ritual }) {
  if (ritual.svg === "shola") {
    return (
      <div className="ritual-shola-pair">
        <div className="ritual-shola-item">
          <AnimatedBengaliArt name="topor" className="ritual-svg-shola" />
          <span>টোপর · Topor</span>
        </div>
        <div className="ritual-shola-item">
          <AnimatedBengaliArt name="mukut" className="ritual-svg-shola" />
          <span>মুকুট · Mukut</span>
        </div>
      </div>
    );
  }

  return (
    <div className="ritual-svg-frame">
      <AnimatedBengaliArt
        name={ritual.svg}
        className="ritual-svg"
        interactive
      />
      {ritual.hint && (
        <span className="ritual-replay-hint" aria-hidden="true">
          <RotateCw size={11} strokeWidth={1.8} />
          {ritual.hint}
        </span>
      )}
    </div>
  );
}

export default function TraditionsSection() {
  return (
    <section
      className="traditions-section"
      id="traditions"
      aria-labelledby="traditions-title"
    >
      <div className="traditions-heading" data-reveal>
        <p className="section-kicker">02 · বাঙালি রীতি · Sacred Rituals</p>
        <h2 id="traditions-title">Moments woven in tradition</h2>
        <p className="traditions-intro">
          Every ceremony in a Bengali wedding carries warmth, colour, and blessing—from
          turmeric mornings to the first glance behind betel leaves.
        </p>
      </div>

      <div className="ritual-list">
        {wedding.traditions.map((ritual, index) => (
          <article
            className={`ritual-card ${index % 2 === 1 ? "ritual-card--reverse" : ""}`}
            key={ritual.id}
            data-reveal
          >
            <div className="ritual-art-wrap">
              <span className="ritual-number">{ritual.number}</span>
              <RitualVisual ritual={ritual} />
            </div>
            <div className="ritual-copy">
              <p className="ritual-bengali">{ritual.bengali}</p>
              <p className="eyebrow">{ritual.eyebrow}</p>
              <h3>{ritual.title}</h3>
              <p className="ritual-desc">{ritual.description}</p>
            </div>
          </article>
        ))}
      </div>

      <GoldBorder className="section-bottom-border" />
    </section>
  );
}
