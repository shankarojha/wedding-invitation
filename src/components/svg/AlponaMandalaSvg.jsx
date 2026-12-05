import { useId } from "react";

export default function AlponaMandalaSvg({
  className = "",
  color = "#FFFFFF",
  accent = "#C9181E",
  ...props
}) {
  const uid = useId().replace(/:/g, "");
  const id = (name) => `${uid}-${name}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 500 500"
      className={`alpona-mandala-svg ${className}`}
      aria-hidden="true"
      style={{ color }}
      {...props}
    >
      <defs>
        <g id={id("outer-petal")}>
          <path
            d="M 0,-232 C 26,-202 52,-178 48,-132 C 46,-114 38,-102 32,-94 L -32,-94 C -38,-102 -46,-114 -48,-132 C -52,-178 -26,-202 0,-232 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="6.5"
            strokeLinejoin="round"
          />
          <path
            d="M 0,-200 C 18,-178 32,-160 30,-130 C 29,-114 16,-102 0,-102 C -16,-102 -29,-114 -30,-130 C -32,-160 -18,-178 0,-200 Z"
            fill={accent}
            stroke="currentColor"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
        </g>

        <g id={id("spiral-fan")}>
          <path
            d="M 0,-152 C 12,-152 18,-162 16,-172 C 14,-182 2,-186 -8,-182 C -18,-178 -22,-164 -16,-154 C -10,-144 6,-142 14,-150 C 20,-156 20,-168 12,-174"
            fill="none"
            stroke="currentColor"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <g fill="currentColor">
            <path d="M -22,-182 C -34,-192 -38,-208 -28,-214 C -18,-220 -12,-204 -14,-186 Z" />
            <path d="M -12,-188 C -18,-204 -16,-222 -4,-224 C 8,-226 8,-208 2,-190 Z" />
            <path d="M 2,-190 C 6,-208 16,-224 26,-220 C 36,-216 28,-198 14,-186 Z" />
            <path d="M 14,-184 C 26,-196 42,-204 46,-194 C 50,-184 34,-174 18,-174 Z" />
            <path d="M -26,-172 C -42,-176 -52,-186 -46,-196 C -40,-206 -26,-192 -20,-178 Z" />
          </g>
          <g fill="currentColor">
            <circle cx="-40" cy="-214" r="2.8" />
            <circle cx="-18" cy="-226" r="2.8" />
            <circle cx="12" cy="-228" r="2.8" />
            <circle cx="38" cy="-212" r="2.8" />
            <circle cx="52" cy="-182" r="2.6" />
          </g>
        </g>

        <g id={id("inner-petal")}>
          <path d="M 0,-28 C 6,-46 11,-66 9,-82 C 7,-91 -7,-91 -9,-82 C -11,-66 -6,-46 0,-28 Z" fill="currentColor" />
          <circle cx="0" cy="-93" r="2.6" fill="currentColor" transform="rotate(11.25)" />
        </g>
      </defs>

      <g transform="translate(250, 250)">
        <g>
          <use href={`#${id("spiral-fan")}`} transform="rotate(30)" />
          <use href={`#${id("spiral-fan")}`} transform="rotate(90)" />
          <use href={`#${id("spiral-fan")}`} transform="rotate(150)" />
          <use href={`#${id("spiral-fan")}`} transform="rotate(210)" />
          <use href={`#${id("spiral-fan")}`} transform="rotate(270)" />
          <use href={`#${id("spiral-fan")}`} transform="rotate(330)" />
        </g>

        <g>
          <use href={`#${id("outer-petal")}`} transform="rotate(0)" />
          <use href={`#${id("outer-petal")}`} transform="rotate(60)" />
          <use href={`#${id("outer-petal")}`} transform="rotate(120)" />
          <use href={`#${id("outer-petal")}`} transform="rotate(180)" />
          <use href={`#${id("outer-petal")}`} transform="rotate(240)" />
          <use href={`#${id("outer-petal")}`} transform="rotate(300)" />
        </g>

        <circle cx="0" cy="0" r="102" fill="none" stroke="currentColor" strokeWidth="6.5" />

        <g>
          <use href={`#${id("inner-petal")}`} transform="rotate(0)" />
          <use href={`#${id("inner-petal")}`} transform="rotate(22.5)" />
          <use href={`#${id("inner-petal")}`} transform="rotate(45)" />
          <use href={`#${id("inner-petal")}`} transform="rotate(67.5)" />
          <use href={`#${id("inner-petal")}`} transform="rotate(90)" />
          <use href={`#${id("inner-petal")}`} transform="rotate(112.5)" />
          <use href={`#${id("inner-petal")}`} transform="rotate(135)" />
          <use href={`#${id("inner-petal")}`} transform="rotate(157.5)" />
          <use href={`#${id("inner-petal")}`} transform="rotate(180)" />
          <use href={`#${id("inner-petal")}`} transform="rotate(202.5)" />
          <use href={`#${id("inner-petal")}`} transform="rotate(225)" />
          <use href={`#${id("inner-petal")}`} transform="rotate(247.5)" />
          <use href={`#${id("inner-petal")}`} transform="rotate(270)" />
          <use href={`#${id("inner-petal")}`} transform="rotate(292.5)" />
          <use href={`#${id("inner-petal")}`} transform="rotate(315)" />
          <use href={`#${id("inner-petal")}`} transform="rotate(337.5)" />
        </g>

        <circle cx="0" cy="0" r="27" fill={accent} stroke="currentColor" strokeWidth="4.5" />
      </g>
    </svg>
  );
}
