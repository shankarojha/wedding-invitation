import AlponaBorderEdge from "../components/svg/AlponaBorderEdge";
import AnimatedBengaliArt from "../components/svg/AnimatedBengaliArt";
import { wedding } from "../data/wedding";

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
              <div className="ritual-svg-frame">
                <AnimatedBengaliArt name={ritual.svg} className="ritual-svg" />
              </div>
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

      <AlponaBorderEdge
        className="section-bottom-border section-bottom-border--light"
        color="rgba(180, 34, 36, 0.32)"
      />
    </section>
  );
}
