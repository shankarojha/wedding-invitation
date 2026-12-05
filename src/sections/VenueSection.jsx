import { ArrowUpRight, Calendar, MapPin } from "lucide-react";
import RitualArtwork from "../components/decorations/RitualArtwork";
import AlponaBorderEdge from "../components/svg/AlponaBorderEdge";
import AlponaMandalaSvg from "../components/svg/AlponaMandalaSvg";
import { formatDate, wedding } from "../data/wedding";

export default function VenueSection() {
  return (
    <section className="venue-section" id="venue" aria-labelledby="venue-title">
      <div className="venue-card" data-reveal>
        <div className="venue-art" aria-hidden="true">
          <AlponaMandalaSvg
            className="venue-alpana"
            color="rgba(255, 253, 248, 0.9)"
            accent="#C9181E"
          />
          <RitualArtwork motif="dhunuchi" className="venue-dhunuchi" />
        </div>

        <div className="venue-copy">
          <p className="section-kicker">04 · অনুষ্ঠানস্থল · The Venues</p>
          <h2 id="venue-title">Where we gather</h2>

          <div className="venue-list">
            {wedding.venues.map((entry) => (
              <article className="venue-entry" key={entry.id}>
                <div className="venue-entry-head">
                  <span className="venue-entry-bengali">{entry.bengali}</span>
                  <time className="venue-entry-date" dateTime={entry.date}>
                    <Calendar size={12} strokeWidth={1.7} aria-hidden="true" />
                    {formatDate(entry.date)}
                  </time>
                </div>
                <h3>{entry.title}</h3>
                <div className="venue-details">
                  <MapPin size={17} strokeWidth={1.6} aria-hidden="true" />
                  <div>
                    <strong>{entry.place}</strong>
                    <span>{entry.address}</span>
                  </div>
                </div>
                {entry.mapUrl ? (
                  <a
                    className="text-link"
                    href={entry.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View on map <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ) : (
                  <p className="venue-pending">
                    Venue location and map link will be updated soon.
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
      <AlponaBorderEdge
        className="section-bottom-border section-bottom-border--light"
        color="rgba(180, 34, 36, 0.32)"
      />
    </section>
  );
}
