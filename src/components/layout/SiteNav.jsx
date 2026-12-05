import { wedding } from "../../data/wedding";

const links = [
  ["Invitation", "invitation"],
  ["Rituals", "traditions"],
  ["Events", "celebrations"],
  ["Venue", "venue"],
];

export default function SiteNav() {
  return (
    <header className="site-header">
      <a href="#home" className="wordmark" aria-label="Back to the beginning">
        {wedding.couple.bride} <span>&amp;</span> {wedding.couple.groom}
      </a>
      <nav aria-label="Main navigation">
        {links.map(([label, id]) => (
          <a href={`#${id}`} key={id}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
