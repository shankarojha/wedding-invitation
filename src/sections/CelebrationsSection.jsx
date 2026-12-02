import { wedding, formatDate } from "../data/wedding";
import { GoldBorder } from "../components/decorations/BengaliOrnaments";

const celebrations = [
  {
    name: "The Wedding",
    date: wedding.dates.wedding,
    note: "The day our stories become one",
  },
  {
    name: "The Reception",
    date: wedding.dates.reception,
    note: "A chance to celebrate together",
  },
];

export default function CelebrationsSection() {
  return (
    <section
      className="celebrations-section"
      id="celebrations"
      aria-labelledby="celebrations-title"
    >
      <div className="celebration-pattern" aria-hidden="true" />
      <div className="celebration-heading" data-reveal>
        <div className="section-index">
          03 <span>SAVE THESE DAYS</span>
        </div>
        <p className="script-line">Two days, one beautiful beginning</p>
        <h2 id="celebrations-title">
          Come celebrate
          <br />
          with us
        </h2>
      </div>
      <div className="event-timeline">
        <span className="timeline-thread" aria-hidden="true" />
        {celebrations.map((event, index) => (
          <article
            className={`event-entry event-entry--${index ? "right" : "left"}`}
            key={event.name}
            data-reveal
          >
            <svg className="timeline-flower" viewBox="0 0 28 28" aria-hidden="true">
              <path
                d="M14 2C17 8 20 10 26 10C21 14 21 18 24 24C18 21 14 22 10 27C10 20 7 17 1 16C7 13 9 10 8 4C12 8 16 9 22 6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            </svg>
            <p className="event-overline">
              {index ? "A joyful gathering" : "The sacred ceremony"}
            </p>
            <h3>{event.name}</h3>
            <time dateTime={event.date}>{formatDate(event.date)}</time>
            <p className="event-note">{event.note}</p>
          </article>
        ))}
      </div>
      <p className="details-pending">More celebration details will be shared soon.</p>
      <GoldBorder className="section-bottom-border" />
    </section>
  );
}
