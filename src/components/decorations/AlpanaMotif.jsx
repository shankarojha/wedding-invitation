export default function AlpanaMotif({ color = "currentColor", className = "" }) {
  return (
    <svg
      className={`alpana-motif ${className}`}
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      style={{ color }}
    >
      <circle cx="90" cy="90" r="42" stroke="currentColor" strokeWidth="1" />
      <circle cx="90" cy="90" r="5" fill="currentColor" />
      {Array.from({ length: 8 }, (_, index) => (
        <g key={index} transform={`rotate(${index * 45} 90 90)`}>
          <path
            d="M90 48C79 60 79 72 90 82C101 72 101 60 90 48Z"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M90 16V31M84 22L90 16L96 22"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="90" cy="38" r="2" fill="currentColor" />
        </g>
      ))}
      <path
        d="M73 90C78 82 84 82 90 90C96 98 102 98 107 90C102 82 96 82 90 90C84 98 78 98 73 90Z"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  );
}
