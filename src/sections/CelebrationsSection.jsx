import { Calendar } from "lucide-react";
import OrnamentalDivider from "../components/decorations/OrnamentalDivider";
import AlponaBorderEdge from "../components/svg/AlponaBorderEdge";
import AlponaHalfBorderSvg from "../components/svg/AlponaHalfBorderSvg";
import { formatDate, wedding } from "../data/wedding";

export default function CelebrationsSection() {
  return (
    <section
      className="celebrations-section"
      id="celebrations"
      aria-labelledby="celebrations-title"
    >
      <AlponaHalfBorderSvg
        className="celebrations-half celebrations-half--left"
        color="rgba(199, 148, 46, 0.45)"
      />
      <AlponaHalfBorderSvg
        className="celebrations-half celebrations-half--right"
        color="rgba(199, 148, 46, 0.45)"
      />
      <div className="celebration-heading" data-reveal>
        <p className="section-kicker">03 · শুভদিন · Save the Dates</p>
        <h2 id="celebrations-title">Celebrate with us</h2>
        <OrnamentalDivider />
      </div>

      <div className="events-grid">
        {wedding.celebrations.map((event) => (
          <article className="event-card" key={event.id} data-reveal>
            <p className="event-bengali">{event.bengali}</p>
            <p className="event-overline">{event.eyebrow}</p>
            <h3>{event.name}</h3>
            <time className="event-date" dateTime={event.date}>
              <Calendar size={14} strokeWidth={1.6} aria-hidden="true" />
              {formatDate(event.date)}
            </time>
            <p className="event-note">{event.note}</p>
          </article>
        ))}
      </div>

      <p className="details-pending">
        Timings and itinerary will be shared closer to the celebration.
      </p>
      <AlponaBorderEdge
        className="section-bottom-border section-bottom-border--light"
        color="rgba(180, 34, 36, 0.32)"
      />
    </section>
  );
}
