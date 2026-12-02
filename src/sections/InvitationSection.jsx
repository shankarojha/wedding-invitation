import OrnamentalDivider from "../components/decorations/OrnamentalDivider";
import { GoldBorder } from "../components/decorations/BengaliOrnaments";
import { wedding, formatDate } from "../data/wedding";

export default function InvitationSection() {
  return (
    <section
      className="invitation-section section-paper"
      id="invitation"
      aria-labelledby="invitation-title"
    >
      <div className="invitation-orbit" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="section-index" data-reveal>
        01 <span>THE INVITATION</span>
      </div>
      <div className="invitation-main" data-reveal>
        <p className="script-line">With open hearts</p>
        <h2 id="invitation-title">
          Together with the blessings
          <br className="desktop-break" /> of our families
        </h2>
        <OrnamentalDivider />
        <p className="invitation-message">
          {wedding.content.invitation}{" "}
          <strong>
            {wedding.couple.bride} and {wedding.couple.groom}
          </strong>
          .
        </p>
        <time className="invitation-date" dateTime={wedding.dates.wedding}>
          {formatDate(wedding.dates.wedding)}
        </time>
      </div>
      <span className="invitation-side-label" aria-hidden="true">
        {wedding.couple.bride.toUpperCase()} & {wedding.couple.groom.toUpperCase()}{" "}
        {"\u00b7"} {new Date(`${wedding.dates.wedding}T00:00:00Z`).getUTCFullYear()}
      </span>
      <GoldBorder className="section-bottom-border" />
    </section>
  );
}
