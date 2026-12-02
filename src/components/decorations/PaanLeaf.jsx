export default function PaanLeaf({ className = "" }) {
  return (
    <svg
      className={`paan-leaf ${className}`}
      viewBox="0 0 120 160"
      fill="none"
      aria-hidden="true"
    >
      <path d="M60 146C28 117 8 83 17 52C25 24 52 10 60 9C68 10 95 24 103 52C112 83 92 117 60 146Z" />
      <path d="M60 145C59 102 61 57 60 12M60 93L34 61M61 112L88 78M60 70L43 43M61 53L78 33" />
      <circle cx="60" cy="40" r="3" fill="currentColor" />
    </svg>
  );
}
