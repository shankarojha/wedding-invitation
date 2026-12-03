import PaanLeaf from "../components/decorations/PaanLeaf";
import RitualArtwork from "../components/decorations/RitualArtwork";
import { GoldBorder } from "../components/decorations/BengaliOrnaments";
import { wedding } from "../data/wedding";

const art = ["lotus", "topor", "conch", "leaf"];

export default function GallerySection() {
  return (
    <section className="gallery-section" id="gallery" aria-labelledby="gallery-title">
      <div className="gallery-heading" data-reveal>
        <div className="section-index">
          06 <span>KEEPSAKES</span>
        </div>
        <p className="script-line">Little moments, held close</p>
        <h2 id="gallery-title">
          The celebration
          <br />
          in fragments
        </h2>
      </div>
      <div className="gallery-grid">
        {wedding.gallery.map((item, index) => (
          <figure
            className={`gallery-item gallery-item--${item.tone}`}
            key={item.id}
            data-reveal
          >
            <div className="gallery-art" data-parallax=".04">
              <span className="gallery-frame" aria-hidden="true" />
              {index === 0 ? (
                <img className="gallery-svg" src="/images/mukut.svg" alt="" />
              ) : index === 1 ? (
                <img className="gallery-svg" src="/images/topor.svg" alt="" />
              ) : index === 2 ? <PaanLeaf /> : <RitualArtwork motif={art[index]} />}
            </div>
            <figcaption>
              <span>0{index + 1}</span>
              {item.label}
            </figcaption>
          </figure>
        ))}
      </div>
      <GoldBorder className="section-bottom-border" />
    </section>
  );
}
