import OrnamentalDivider from "../components/decorations/OrnamentalDivider";
import AlponaBorderEdge from "../components/svg/AlponaBorderEdge";
import AlponaMandalaSvg from "../components/svg/AlponaMandalaSvg";
import AnimatedBengaliArt from "../components/svg/AnimatedBengaliArt";
import { formatDate, wedding } from "../data/wedding";

export default function InvitationSection() {
  return (
    <section
      className="invitation-section"
      id="invitation"
      aria-labelledby="invitation-title"
    >
      <AlponaMandalaSvg
        className="invitation-alpana"
        color="rgba(199, 148, 46, 0.58)"
        accent="rgba(180, 34, 36, 0.28)"
      />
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
            <span>বর ও কনে</span> · {wedding.couple.groom} &amp; {wedding.couple.bride}
          </figcaption>
        </figure>
      </div>
      <AlponaBorderEdge
        className="section-bottom-border section-bottom-border--light"
        color="rgba(180, 34, 36, 0.32)"
      />
    </section>
  );
}
