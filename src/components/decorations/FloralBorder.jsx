export default function FloralBorder({
  className = "",
  color = "currentColor",
  opacity = 0.68,
}) {
  return (
    <svg
      className={`floral-decoration ${className}`}
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ color, opacity }}
    >
      <circle
        cx="120"
        cy="120"
        r="75"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="2 5"
      />

      <circle cx="120" cy="120" r="62" stroke="currentColor" strokeWidth="0.8" />

      {Array.from({ length: 8 }).map((_, index) => (
        <ellipse
          key={index}
          cx="120"
          cy="83"
          rx="12"
          ry="28"
          stroke="currentColor"
          strokeWidth="1"
          transform={`rotate(${index * 45} 120 120)`}
        />
      ))}

      <circle cx="120" cy="120" r="15" stroke="currentColor" strokeWidth="1" />

      <circle cx="120" cy="120" r="5" fill="currentColor" />

      {Array.from({ length: 16 }).map((_, index) => {
        const angle = (index * Math.PI * 2) / 16;

        const x = 120 + Math.cos(angle) * 91;
        const y = 120 + Math.sin(angle) * 91;

        return <circle key={`dot-${index}`} cx={x} cy={y} r="2" fill="currentColor" />;
      })}
    </svg>
  );
}
