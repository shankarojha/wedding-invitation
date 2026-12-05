import { useId } from "react";

export default function AlponaShankhaSvg({
  className = "",
  color = "#F4E6D4",
  ...props
}) {
  const uid = useId().replace(/:/g, "");
  const id = (name) => `${uid}-${name}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 360 640"
      className={`alpona-shankha-svg ${className}`}
      aria-hidden="true"
      style={{ color }}
      {...props}
    >
      <defs>
        <g id={id("side-vine")} fill="currentColor" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <g transform="translate(64, 152)">
            <circle cx="0" cy="0" r="4.5" />
            <ellipse cx="0" cy="-16" rx="4.2" ry="9.5" />
            <ellipse cx="0" cy="-16" rx="4.2" ry="9.5" transform="rotate(52)" />
            <ellipse cx="0" cy="-16" rx="4.2" ry="9.5" transform="rotate(104)" />
            <ellipse cx="0" cy="-16" rx="4.2" ry="9.5" transform="rotate(156)" />
            <ellipse cx="0" cy="-16" rx="4.2" ry="9.5" transform="rotate(208)" />
            <ellipse cx="0" cy="-16" rx="4.2" ry="9.5" transform="rotate(260)" />
            <ellipse cx="0" cy="-16" rx="4.2" ry="9.5" transform="rotate(312)" />
          </g>
          <path d="M 64,174 C 46,216 44,264 62,306 C 72,332 72,364 56,396" fill="none" strokeWidth="4" />
          <path d="M 56,196 C 42,190 34,182 36,174 C 44,174 52,184 56,196 Z" stroke="none" />
          <path d="M 52,226 C 36,222 28,214 30,206 C 38,206 46,214 52,226 Z" stroke="none" />
          <path d="M 52,258 C 36,256 28,248 30,240 C 38,240 46,248 52,258 Z" stroke="none" />
          <path d="M 58,288 C 42,288 34,282 36,274 C 44,274 52,280 58,288 Z" stroke="none" />
          <path d="M 58,204 C 72,196 80,188 78,180 C 70,180 62,190 58,204 Z" stroke="none" />
          <path d="M 54,238 C 68,232 76,224 74,216 C 66,216 58,226 54,238 Z" stroke="none" />
          <path d="M 56,272 C 70,268 78,260 76,252 C 68,252 60,260 56,272 Z" stroke="none" />
          <path
            d="M 64,344 C 52,332 42,324 36,322 M 66,360 C 52,354 40,350 32,352 M 62,374 C 48,374 38,376 32,382"
            fill="none"
            strokeWidth="3.2"
          />
          <path
            d="M 66,356 C 78,342 86,334 92,332 M 64,372 C 78,364 88,362 96,364"
            fill="none"
            strokeWidth="3.2"
          />
          <circle cx="34" cy="318" r="3.5" stroke="none" />
          <circle cx="28" cy="352" r="3.5" stroke="none" />
          <circle cx="28" cy="384" r="3.5" stroke="none" />
          <circle cx="96" cy="330" r="3.5" stroke="none" />
          <circle cx="100" cy="364" r="3.5" stroke="none" />
        </g>

        <g id={id("bottom-sprig")} fill="currentColor" stroke="currentColor" strokeLinecap="round">
          <path d="M 116,502 C 94,492 78,478 68,464" fill="none" strokeWidth="3.5" />
          <path d="M 102,494 C 86,494 72,496 64,502 C 74,506 90,502 102,494 Z" stroke="none" />
          <path d="M 88,484 C 74,478 62,476 54,480 C 62,486 76,488 88,484 Z" stroke="none" />
          <path d="M 96,490 C 92,476 86,466 80,462 C 80,472 86,482 96,490 Z" stroke="none" />
        </g>
      </defs>

      <g fill="currentColor" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 14,14 L 346,14 L 346,462 L 180,624 L 14,462 Z" fill="none" strokeWidth="7" />

        <path
          d="M 16,38 C 28,50 40,50 52,38 C 64,50 76,50 88,38 C 100,50 112,50 124,38 C 136,50 148,50 160,38 C 172,50 184,50 196,38 C 208,50 220,50 232,38 C 244,50 256,50 268,38 C 280,50 292,50 304,38 C 316,50 328,50 344,38"
          fill="none"
          strokeWidth="5"
        />

        <g stroke="none">
          <circle cx="34" cy="30" r="3.8" />
          <circle cx="70" cy="30" r="3.8" />
          <circle cx="106" cy="30" r="3.8" />
          <circle cx="142" cy="30" r="3.8" />
          <circle cx="178" cy="30" r="3.8" />
          <circle cx="214" cy="30" r="3.8" />
          <circle cx="250" cy="30" r="3.8" />
          <circle cx="286" cy="30" r="3.8" />
          <circle cx="322" cy="30" r="3.8" />
        </g>

        <g stroke="none">
          <circle cx="42" cy="61" r="4.8" />
          <circle cx="88" cy="61" r="4.8" />
          <circle cx="134" cy="61" r="4.8" />
          <circle cx="180" cy="61" r="4.8" />
          <circle cx="226" cy="61" r="4.8" />
          <circle cx="272" cy="61" r="4.8" />
          <circle cx="318" cy="61" r="4.8" />
        </g>

        <line x1="14" y1="76" x2="346" y2="76" strokeWidth="6" />

        <path
          d="M 28,90 C 38,104 52,104 62,90 C 72,104 86,104 96,90 C 106,104 120,104 130,90 C 140,104 154,104 164,90"
          fill="none"
          strokeWidth="4.8"
        />
        <path
          d="M 196,90 C 206,104 220,104 230,90 C 240,104 254,104 264,90 C 274,104 288,104 298,90 C 308,104 322,104 332,90"
          fill="none"
          strokeWidth="4.8"
        />
        <g stroke="none">
          <circle cx="45" cy="91" r="3.2" />
          <circle cx="79" cy="91" r="3.2" />
          <circle cx="113" cy="91" r="3.2" />
          <circle cx="147" cy="91" r="3.2" />
          <circle cx="180" cy="91" r="3.6" />
          <circle cx="213" cy="91" r="3.2" />
          <circle cx="247" cy="91" r="3.2" />
          <circle cx="281" cy="91" r="3.2" />
          <circle cx="315" cy="91" r="3.2" />
        </g>

        <g stroke="none">
          <path d="M 180,104 C 174,112 168,118 164,124 C 174,122 186,122 196,124 C 192,118 186,112 180,104 Z" />
          <path d="M 154,132 C 168,126 192,126 206,132 C 208,136 206,140 202,140 C 188,136 172,136 158,140 C 154,140 152,136 154,132 Z" />
          <path d="M 140,150 C 162,140 198,140 220,150 C 224,155 220,162 214,162 C 192,154 168,154 146,162 C 140,162 136,155 140,150 Z" />

          <path
            fillRule="evenodd"
            d="M 180,166 C 122,166 94,202 96,246 C 98,292 146,326 168,378 C 172,388 184,390 186,376 C 192,334 226,304 246,272 C 264,244 266,204 238,182 C 222,170 202,166 180,166 Z M 184,188 C 214,188 232,208 230,236 C 228,266 194,284 182,320 C 178,332 175,346 174,358 C 172,338 174,316 182,298 C 194,272 218,256 218,232 C 218,210 202,198 184,198 C 162,198 148,214 148,234 C 148,254 166,268 186,266 C 202,264 212,250 210,236 C 208,222 196,214 184,216 C 174,218 168,226 170,236 C 172,244 180,248 188,246 C 194,244 196,238 194,233 C 192,229 186,228 183,231 C 181,233 182,237 185,237 C 188,237 190,235 188,232 C 194,228 202,234 200,244 C 198,254 184,260 172,256 C 158,250 154,234 160,220 C 166,204 184,198 202,206 C 218,214 224,234 214,254 C 202,276 172,282 152,266 C 134,250 132,220 148,200 C 158,190 170,188 184,188 Z"
          />
        </g>

        <use href={`#${id("side-vine")}`} />
        <use href={`#${id("side-vine")}`} transform="translate(360, 0) scale(-1, 1)" />

        <g stroke="none">
          <circle cx="116" cy="128" r="4.2" />
          <circle cx="244" cy="128" r="4.2" />
          <circle cx="128" cy="368" r="4.2" />
          <circle cx="232" cy="368" r="4.2" />
        </g>

        <line x1="14" y1="406" x2="346" y2="406" strokeWidth="6" />
        <path
          d="M 16,422 L 32,434 L 48,422 L 64,434 L 80,422 L 96,434 L 112,422 L 128,434 L 144,422 L 160,434 L 176,422 L 192,434 L 208,422 L 224,434 L 240,422 L 256,434 L 272,422 L 288,434 L 304,422 L 320,434 L 344,422"
          fill="none"
          strokeWidth="5.5"
        />
        <line x1="14" y1="448" x2="346" y2="448" strokeWidth="6" />

        <g transform="translate(180, 506)" stroke="none">
          <circle cx="0" cy="0" r="8.5" />
          <ellipse cx="0" cy="-29" rx="6.2" ry="16" />
          <ellipse cx="0" cy="-29" rx="6.2" ry="16" transform="rotate(30)" />
          <ellipse cx="0" cy="-29" rx="6.2" ry="16" transform="rotate(60)" />
          <ellipse cx="0" cy="-29" rx="6.2" ry="16" transform="rotate(90)" />
          <ellipse cx="0" cy="-29" rx="6.2" ry="16" transform="rotate(120)" />
          <ellipse cx="0" cy="-29" rx="6.2" ry="16" transform="rotate(150)" />
          <ellipse cx="0" cy="-29" rx="6.2" ry="16" transform="rotate(180)" />
          <ellipse cx="0" cy="-29" rx="6.2" ry="16" transform="rotate(210)" />
          <ellipse cx="0" cy="-29" rx="6.2" ry="16" transform="rotate(240)" />
          <ellipse cx="0" cy="-29" rx="6.2" ry="16" transform="rotate(270)" />
          <ellipse cx="0" cy="-29" rx="6.2" ry="16" transform="rotate(300)" />
          <ellipse cx="0" cy="-29" rx="6.2" ry="16" transform="rotate(330)" />
        </g>

        <use href={`#${id("bottom-sprig")}`} />
        <use href={`#${id("bottom-sprig")}`} transform="translate(360, 0) scale(-1, 1)" />

        <g stroke="none">
          <ellipse cx="180" cy="586" rx="5.5" ry="14" />
          <ellipse cx="163" cy="574" rx="4.5" ry="11" transform="rotate(-28, 163, 574)" />
          <ellipse cx="197" cy="574" rx="4.5" ry="11" transform="rotate(28, 197, 574)" />
        </g>

        <g stroke="none">
          <circle cx="52" cy="466" r="4" />
          <circle cx="118" cy="468" r="4.2" />
          <circle cx="242" cy="468" r="4.2" />
          <circle cx="308" cy="466" r="4" />
          <circle cx="122" cy="534" r="4" />
          <circle cx="238" cy="534" r="4" />
        </g>
      </g>
    </svg>
  );
}
