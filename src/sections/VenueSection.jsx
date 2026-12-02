import { ArrowUpRight, MapPin } from "lucide-react";
import RitualArtwork from "../components/decorations/RitualArtwork";
import { GoldBorder } from "../components/decorations/BengaliOrnaments";
import { wedding } from "../data/wedding";

export default function VenueSection() {
  return (
    <section className="venue-section" id="venue" aria-labelledby="venue-title">
      <div className="venue-art" aria-hidden="true">
        <span className="venue-sun" />
        <span className="venue-horizon venue-horizon--one" />
        <span className="venue-horizon venue-horizon--two" />
        <RitualArtwork motif="dhunuchi" />
      </div>
      <GoldBorder className="section-bottom-border" />
      <div className="venue-copy" data-reveal>
        <div className="section-index">
          05 <span>THE GATHERING PLACE</span>
        </div>
        <p className="script-line">A place for everyone we love</p>
        <h2 id="venue-title">
          Where we’ll
          <br />
          meet
        </h2>
        <div className="venue-details">
          <MapPin size={18} strokeWidth={1.4} aria-hidden="true" />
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
          <span className="venue-pending">
            Venue and map details will be shared soon.
          </span>
        )}
      </div>
    </section>
  );
}
