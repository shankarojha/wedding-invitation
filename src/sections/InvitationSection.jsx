import AlpanaMotif from "../components/decorations/AlpanaMotif";
import { GoldBorder } from "../components/decorations/BengaliOrnaments";
import OrnamentalDivider from "../components/decorations/OrnamentalDivider";
import AnimatedBengaliArt from "../components/svg/AnimatedBengaliArt";
import { formatDate, wedding } from "../data/wedding";

export default function InvitationSection() {
  return (
    <section
      className="invitation-section"
      id="invitation"
      aria-labelledby="invitation-title"
    >
      <AlpanaMotif className="invitation-alpana" color="var(--gold)" />
      <div className="invitation-shell">
        <div className="invitation-main" data-reveal>
          <p className="section-kicker">01 · শুভ পরিণয় · The Invitation</p>
          <h2 id="invitation-title">
            Together with the blessings of our families
          </h2>
          <OrnamentalDivider />
          <p className="invitation-message">
            {wedding.content.invitation}{" "}
            <strong>
              {wedding.couple.bride} &amp; {wedding.couple.groom}
            </strong>
            .
          </p>
          <time className="invitation-date" dateTime={wedding.dates.wedding}>
            {formatDate(wedding.dates.wedding)}
          </time>
        </div>

        <figure className="invitation-couple-card" data-reveal>
          <div className="couple-arch-frame">
            <AnimatedBengaliArt name="bor-kone" className="couple-svg" />
          </div>
          <figcaption className="couple-caption">
            <span>বর ও কনে</span> · {wedding.couple.bride} &amp; {wedding.couple.groom}
          </figcaption>
        </figure>
      </div>
      <GoldBorder className="section-bottom-border" />
    </section>
  );
}
