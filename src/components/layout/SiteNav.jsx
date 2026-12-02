import { wedding } from "../../data/wedding";
import { formatDate } from "../../data/wedding";

const links = [
  ["Story", "traditions"],
  ["Celebrations", "celebrations"],
  ["Venue", "venue"],
  ["Gallery", "gallery"],
];

export default function SiteNav() {
  return (
    <header className="site-header">
      <a href="#home" className="wordmark" aria-label="Back to the beginning">
        {wedding.couple.bride} <span>&</span> {wedding.couple.groom}
      </a>
      <nav aria-label="Main navigation">
        {links.map(([label, id]) => (
          <a href={`#${id}`} key={id}>
            {label}
          </a>
        ))}
      </nav>
      <a className="header-date" href="#celebrations">
        {formatDate(wedding.dates.wedding)}
      </a>
    </header>
  );
}
