import { ArrowUpRight, MapPin } from "lucide-react";
import AlpanaMotif from "../components/decorations/AlpanaMotif";
import { GoldBorder } from "../components/decorations/BengaliOrnaments";
import RitualArtwork from "../components/decorations/RitualArtwork";
import { wedding } from "../data/wedding";

export default function VenueSection() {
  return (
    <section className="venue-section" id="venue" aria-labelledby="venue-title">
      <div className="venue-card" data-reveal>
        <div className="venue-art" aria-hidden="true">
          <AlpanaMotif className="venue-alpana" color="var(--gold)" />
          <RitualArtwork motif="dhunuchi" className="venue-dhunuchi" />
        </div>

        <div className="venue-copy">
          <p className="section-kicker">04 · অনুষ্ঠানস্থল · The Venue</p>
          <h2 id="venue-title">Where we gather</h2>
          <div className="venue-details">
            <MapPin size={18} strokeWidth={1.6} aria-hidden="true" />
            <div>
              <strong>{wedding.venue.name}</strong>
              <span>{wedding.venue.address}</span>
            </div>
          </div>
          {wedding.venue.mapUrl ? (
            <a
              className="text-link"
              href={wedding.venue.mapUrl}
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
        </div>
      </div>
      <GoldBorder className="section-bottom-border" />
    </section>
  );
}
