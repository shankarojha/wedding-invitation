import { Calendar } from "lucide-react";
import { GoldBorder } from "../components/decorations/BengaliOrnaments";
import OrnamentalDivider from "../components/decorations/OrnamentalDivider";
import { formatDate, wedding } from "../data/wedding";

export default function CelebrationsSection() {
  return (
    <section
      className="celebrations-section"
      id="celebrations"
      aria-labelledby="celebrations-title"
    >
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
      <GoldBorder className="section-bottom-border" />
    </section>
  );
}
