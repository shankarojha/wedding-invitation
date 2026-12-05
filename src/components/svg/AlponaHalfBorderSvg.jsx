import { useId } from "react";

export default function AlponaHalfBorderSvg({
  className = "",
  color = "#FFFFFF",
  ...props
}) {
  const uid = useId().replace(/:/g, "");
  const id = (name) => `${uid}-${name}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 320 560"
      className={`alpona-half-border-svg ${className}`}
      aria-hidden="true"
      style={{ color }}
      {...props}
    >
      <defs>
        <g id={id("mid-petal")}>
          <path
            d="M -98,0 C -114,-14 -138,-18 -152,-12 C -160,-8 -160,8 -152,12 C -138,18 -114,14 -98,0 Z"
            fill="currentColor"
          />
          <path
            d="M -146,-26 C -172,-20 -172,20 -146,26"
            fill="none"
            stroke="currentColor"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </g>

        <g id={id("outer-arch")}>
          <path
            d="M -176,-42 C -216,-48 -244,-22 -268,0 C -244,22 -216,48 -176,42"
            fill="none"
            stroke="currentColor"
            strokeWidth="4.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d="M -182,-32 C -212,-36 -234,-16 -248,0 C -234,16 -212,36 -182,32"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <circle cx="-198" cy="0" r="8" fill="currentColor" />
          <g fill="currentColor">
            <path d="M -209,0 C -218,-5 -228,-4 -232,0 C -228,4 -218,5 -209,0 Z" />
            <path d="M -207,-7 C -215,-14 -223,-17 -226,-14 C -225,-10 -216,-4 -207,-7 Z" />
            <path d="M -207,7 C -215,14 -223,17 -226,14 C -225,10 -216,4 -207,7 Z" />
            <path d="M -200,-11 C -205,-20 -210,-25 -213,-23 C -213,-19 -207,-12 -200,-11 Z" />
            <path d="M -200,11 C -205,20 -210,25 -213,23 C -213,19 -207,12 -200,11 Z" />
          </g>
          <g fill="currentColor">
            <circle cx="-277" cy="0" r="5.5" />
            <circle cx="-254" cy="-19" r="3.5" />
            <circle cx="-241" cy="-31" r="3.8" />
            <circle cx="-226" cy="-41" r="4" />
            <circle cx="-209" cy="-47" r="4.2" />
            <circle cx="-192" cy="-49" r="4.2" />
            <circle cx="-254" cy="19" r="3.5" />
            <circle cx="-241" cy="31" r="3.8" />
            <circle cx="-226" cy="41" r="4" />
            <circle cx="-209" cy="47" r="4.2" />
            <circle cx="-192" cy="49" r="4.2" />
          </g>
        </g>
      </defs>

      <g transform="translate(302, 280)">
        <line x1="0" y1="-242" x2="0" y2="242" stroke="currentColor" strokeWidth="9" strokeLinecap="round" />

        <circle cx="-14" cy="0" r="8.5" fill="currentColor" />
        <g fill="currentColor">
          <path d="M -26,0 C -42,-11 -62,-12 -70,0 C -62,12 -42,11 -26,0 Z" />
          <path d="M -24,-9 C -38,-22 -54,-30 -60,-22 C -56,-10 -38,-4 -24,-9 Z" />
          <path d="M -24,9 C -38,22 -54,30 -60,22 C -56,10 -38,4 -24,9 Z" />
          <path d="M -16,-16 C -26,-34 -34,-48 -24,-52 C -12,-50 -8,-30 -16,-16 Z" />
          <path d="M -16,16 C -26,34 -34,48 -24,52 C -12,50 -8,30 -16,16 Z" />
        </g>

        <path d="M 0,-74 A 74,74 0 0,0 0,74" fill="none" stroke="currentColor" strokeWidth="7.5" />
        <path d="M 0,-86 A 86,86 0 0,0 0,86" fill="none" stroke="currentColor" strokeWidth="4.5" />
        <path d="M 0,-96 A 96,96 0 0,0 0,96" fill="none" stroke="currentColor" strokeWidth="3.5" />

        <g>
          <use href={`#${id("mid-petal")}`} transform="rotate(-76)" />
          <use href={`#${id("mid-petal")}`} transform="rotate(-57)" />
          <use href={`#${id("mid-petal")}`} transform="rotate(-38)" />
          <use href={`#${id("mid-petal")}`} transform="rotate(-19)" />
          <use href={`#${id("mid-petal")}`} transform="rotate(0)" />
          <use href={`#${id("mid-petal")}`} transform="rotate(19)" />
          <use href={`#${id("mid-petal")}`} transform="rotate(38)" />
          <use href={`#${id("mid-petal")}`} transform="rotate(57)" />
          <use href={`#${id("mid-petal")}`} transform="rotate(76)" />
        </g>

        <g>
          <use href={`#${id("outer-arch")}`} transform="rotate(-68) scale(0.95)" />
          <use href={`#${id("outer-arch")}`} transform="rotate(-34)" />
          <use href={`#${id("outer-arch")}`} transform="rotate(0)" />
          <use href={`#${id("outer-arch")}`} transform="rotate(34)" />
          <use href={`#${id("outer-arch")}`} transform="rotate(68) scale(0.95)" />
        </g>
      </g>
    </svg>
  );
}
