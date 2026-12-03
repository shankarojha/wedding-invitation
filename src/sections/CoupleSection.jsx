import MotionLink from "../components/ui/MotionLink";
import { GoldBorder } from "../components/decorations/BengaliOrnaments";
import { wedding } from "../data/wedding";

export default function CoupleSection() {
  return (
    <section className="couple-section" id="couple" aria-labelledby="couple-title">
      <figure className="couple-photo couple-photo--one" data-parallax=".08">
        <img className="couple-illustration" src="/images/bor-kone.svg" alt="Illustration of a Bengali bride and groom" />
      </figure>
      <div className="couple-copy" data-reveal>
        <div className="section-index">
          04 <span>THE COUPLE</span>
        </div>
        <p className="script-line">Two lives, one shared journey</p>
        <h2 id="couple-title">
          {wedding.couple.bride}
          <br />
          <span>&</span> {wedding.couple.groom}
        </h2>
        <p>
          We can&apos;t wait to gather with the people who make life beautiful and
          celebrate the beginning of our next chapter.
        </p>
        <MotionLink href="#gallery" className="text-link">
          A glimpse of the celebration <span aria-hidden="true">&rarr;</span>
        </MotionLink>
      </div>
      <figure className="couple-photo couple-photo--two" data-parallax=".05">
        <img className="couple-ornament" src="/images/mukut.svg" alt="" />
      </figure>
      <GoldBorder className="section-bottom-border" />
    </section>
  );
}
