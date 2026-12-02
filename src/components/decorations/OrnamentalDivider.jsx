export default function OrnamentalDivider({ className = "" }) {
  return (
    <div className={`ornamental-divider ${className}`} aria-hidden="true">
      <span className="divider-line" />
      <svg viewBox="0 0 44 30" fill="none">
        <path d="M22 25C16 20 10 14 12 8C14 3 20 6 22 12C24 6 30 3 32 8C34 14 28 20 22 25Z" />
        <path d="M4 15C10 15 14 16 18 20M40 15C34 15 30 16 26 20M22 2V27" />
      </svg>
      <span className="divider-line" />
    </div>
  );
}
