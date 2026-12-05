import { useId } from "react";

export default function ToporSvg({ className = "", ...props }) {
  const uid = useId().replace(/:/g, "");
  const id = (name) => `${uid}-${name}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="60 55 400 620"
      className={`bengali-svg topor-svg ${className}`}
      role="img"
      aria-label="Traditional Bengali groom's shola topor"
      {...props}
    >
      <defs>
        <linearGradient id={id("creamTier")} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F6DBC7" />
          <stop offset="18%" stopColor="#FFF9F0" />
          <stop offset="75%" stopColor="#FFF6E8" />
          <stop offset="100%" stopColor="#F2CEB5" />
        </linearGradient>

        <linearGradient id={id("goldBand")} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#DF9E42" />
          <stop offset="30%" stopColor="#F8D27A" />
          <stop offset="65%" stopColor="#F1BC5B" />
          <stop offset="100%" stopColor="#D48E35" />
        </linearGradient>

        <linearGradient id={id("redBand")} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#C9453B" />
          <stop offset="45%" stopColor="#E86256" />
          <stop offset="100%" stopColor="#BC3B31" />
        </linearGradient>

        <linearGradient id={id("blueMedallion")} x1="20%" y1="15%" x2="80%" y2="85%">
          <stop offset="0%" stopColor="#E7F3FA" />
          <stop offset="60%" stopColor="#C5DFEE" />
          <stop offset="100%" stopColor="#9FC1D8" />
        </linearGradient>

        <g id={id("cute-flower")}>
          <ellipse cx="0" cy="-9" rx="3.4" ry="5.6" fill="#EBB85E" stroke="#7A4B3E" strokeWidth="1" />
          <ellipse cx="0" cy="-9" rx="3.4" ry="5.6" fill="#EBB85E" stroke="#7A4B3E" strokeWidth="1" transform="rotate(60)" />
          <ellipse cx="0" cy="-9" rx="3.4" ry="5.6" fill="#EBB85E" stroke="#7A4B3E" strokeWidth="1" transform="rotate(120)" />
          <ellipse cx="0" cy="-9" rx="3.4" ry="5.6" fill="#EBB85E" stroke="#7A4B3E" strokeWidth="1" transform="rotate(180)" />
          <ellipse cx="0" cy="-9" rx="3.4" ry="5.6" fill="#EBB85E" stroke="#7A4B3E" strokeWidth="1" transform="rotate(240)" />
          <ellipse cx="0" cy="-9" rx="3.4" ry="5.6" fill="#EBB85E" stroke="#7A4B3E" strokeWidth="1" transform="rotate(300)" />
          <circle cx="0" cy="0" r="4" fill="#D94B40" stroke="#7A4B3E" strokeWidth="1.1" />
        </g>

        <g id={id("soft-flower")}>
          <ellipse cx="0" cy="-8.5" rx="3.6" ry="5.5" fill="#EBC26C" />
          <ellipse cx="0" cy="-8.5" rx="3.6" ry="5.5" fill="#EBC26C" transform="rotate(60)" />
          <ellipse cx="0" cy="-8.5" rx="3.6" ry="5.5" fill="#EBC26C" transform="rotate(120)" />
          <ellipse cx="0" cy="-8.5" rx="3.6" ry="5.5" fill="#EBC26C" transform="rotate(180)" />
          <ellipse cx="0" cy="-8.5" rx="3.6" ry="5.5" fill="#EBC26C" transform="rotate(240)" />
          <ellipse cx="0" cy="-8.5" rx="3.6" ry="5.5" fill="#EBC26C" transform="rotate(300)" />
          <circle cx="0" cy="0" r="3.4" fill="#B7573F" />
        </g>

        <path
          id={id("sparkle")}
          d="M 0,-13 C 1.8,-4 4,-1.8 13,0 C 4,1.8 1.8,4 0,13 C -1.8,4 -4,1.8 -13,0 C -4,-1.8 -1.8,-4 0,-13 Z"
          fill="#ECC26F"
        />

        <g id={id("dangling-ornament")}>
          <path
            d="M -5,-40 C -6,-24 -6,-10 -3,0 L 3,0 C 6,-10 6,-24 5,-40 Z"
            fill={`url(#${id("blueMedallion")})`}
            stroke="#7A4B3E"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="0" cy="18" r="22" fill="#FFFDF9" stroke="#7A4B3E" strokeWidth="2.4" />
          <circle cx="0" cy="18" r="15.5" fill={`url(#${id("blueMedallion")})`} stroke="#8BAAC0" strokeWidth="1.2" />
          <ellipse cx="-5" cy="12" rx="4.5" ry="3" fill="#FFFFFF" opacity="0.85" transform="rotate(-25, -5, 12)" />
          <circle cx="-13" cy="39" r="3.8" fill="#D5E7F2" stroke="#7A4B3E" strokeWidth="2" />
          <circle cx="0" cy="43" r="4" fill="#D5E7F2" stroke="#7A4B3E" strokeWidth="2" />
          <circle cx="13" cy="39" r="3.8" fill="#D5E7F2" stroke="#7A4B3E" strokeWidth="2" />
        </g>
      </defs>

      <g className="svg-topor-body">
        <g className="svg-topor-dangle-left">
          <g transform="translate(106, 616)">
            <use href={`#${id("dangling-ornament")}`} />
            <path
              d="M -31,14 C -33,19 -33,24 -30,28 M -38,17 C -39,21 -39,25 -37,28"
              fill="none"
              stroke="#7A4B3E"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        </g>

        <g className="svg-topor-dangle-right">
          <g transform="translate(414, 616)">
            <use href={`#${id("dangling-ornament")}`} />
            <path
              d="M 31,14 C 33,19 33,24 30,28 M 38,17 C 39,21 39,25 37,28"
              fill="none"
              stroke="#7A4B3E"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        </g>

        <path
          d="M 96,548 C 80,564 84,586 108,594 C 154,608 206,612 260,612 C 314,612 366,608 412,594 C 436,586 440,564 424,548 Z"
          fill={`url(#${id("creamTier")})`}
          stroke="#7A4B3E"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <g fill="#FFF9F0" stroke="#C9A28C" strokeWidth="1.6">
          <rect x="97" y="556" width="16" height="30" rx="8" transform="rotate(14, 105, 571)" />
          <rect x="116" y="563" width="17" height="31" rx="8.5" transform="rotate(10, 124, 578)" />
          <rect x="137" y="568" width="18" height="32" rx="9" transform="rotate(7, 146, 584)" />
          <rect x="159" y="572" width="18" height="33" rx="9" transform="rotate(4, 168, 588)" />
          <rect x="181" y="575" width="19" height="33" rx="9.5" transform="rotate(2, 190, 591)" />
          <rect x="204" y="577" width="19" height="33" rx="9.5" />
          <rect x="227" y="578" width="20" height="33" rx="10" />
          <rect x="250" y="578" width="20" height="33" rx="10" />
          <rect x="273" y="578" width="20" height="33" rx="10" />
          <rect x="297" y="577" width="19" height="33" rx="9.5" />
          <rect x="320" y="575" width="19" height="33" rx="9.5" transform="rotate(-2, 329, 591)" />
          <rect x="343" y="572" width="18" height="33" rx="9" transform="rotate(-4, 352, 588)" />
          <rect x="365" y="568" width="18" height="32" rx="9" transform="rotate(-7, 374, 584)" />
          <rect x="387" y="563" width="17" height="31" rx="8.5" transform="rotate(-10, 395, 578)" />
          <rect x="407" y="556" width="16" height="30" rx="8" transform="rotate(-14, 415, 571)" />
        </g>
        <path
          d="M 96,548 C 80,564 84,586 108,594 C 154,608 206,612 260,612 C 314,612 366,608 412,594 C 436,586 440,564 424,548"
          fill="none"
          stroke="#7A4B3E"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        <path
          d="M 118,500 C 102,516 96,536 98,552 C 138,572 200,578 260,578 C 320,578 382,572 422,552 C 424,536 418,516 402,500 Z"
          fill={`url(#${id("creamTier")})`}
          stroke="#7A4B3E"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <use href={`#${id("soft-flower")}`} transform="translate(122, 534) scale(1.05)" />
        <use href={`#${id("soft-flower")}`} transform="translate(163, 546) scale(1.1)" />
        <use href={`#${id("soft-flower")}`} transform="translate(209, 552) scale(1.12)" />
        <use href={`#${id("soft-flower")}`} transform="translate(260, 554) scale(1.15)" />
        <use href={`#${id("soft-flower")}`} transform="translate(311, 552) scale(1.12)" />
        <use href={`#${id("soft-flower")}`} transform="translate(357, 546) scale(1.1)" />
        <use href={`#${id("soft-flower")}`} transform="translate(398, 534) scale(1.05)" />
        <g fill="#D15145">
          <circle cx="142" cy="548" r="2.3" />
          <circle cx="186" cy="558" r="2.3" />
          <circle cx="235" cy="563" r="2.3" />
          <circle cx="285" cy="563" r="2.3" />
          <circle cx="334" cy="558" r="2.3" />
          <circle cx="378" cy="548" r="2.3" />
        </g>
        <g fill="#E5A84B">
          <circle cx="144" cy="534" r="2" />
          <circle cx="187" cy="542" r="2" />
          <circle cx="235" cy="546" r="2" />
          <circle cx="285" cy="546" r="2" />
          <circle cx="333" cy="542" r="2" />
          <circle cx="376" cy="534" r="2" />
        </g>

        <path
          d="M 118,498 C 156,515 208,521 260,521 C 312,521 364,515 402,498 L 404,506 C 366,523 314,529 260,529 C 206,529 154,523 116,506 Z"
          fill={`url(#${id("redBand")})`}
          stroke="#7A4B3E"
          strokeWidth="2.2"
        />

        <path
          d="M 134,434 C 108,448 102,482 118,500 C 158,517 208,523 260,523 C 312,523 362,517 402,500 C 418,482 412,448 386,434 Z"
          fill={`url(#${id("creamTier")})`}
          stroke="#7A4B3E"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <g fill="none" stroke="#C9A28C" strokeWidth="1.9" strokeLinecap="round">
          <path d="M 260,454 L 260,520" />
          <path d="M 236,454 C 234,476 234,498 237,519" />
          <path d="M 212,453 C 208,475 208,497 213,517" />
          <path d="M 188,450 C 181,472 181,494 189,514" />
          <path d="M 164,446 C 154,468 154,490 164,510" />
          <path d="M 142,442 C 130,464 130,486 140,504" />
          <path d="M 284,454 C 286,476 286,498 283,519" />
          <path d="M 308,453 C 312,475 312,497 307,517" />
          <path d="M 332,450 C 339,472 339,494 331,514" />
          <path d="M 356,446 C 366,468 366,490 356,510" />
          <path d="M 378,442 C 390,464 390,486 380,504" />
        </g>

        <path
          d="M 134,431 C 170,446 215,451 260,451 C 305,451 350,446 386,431 L 389,439 C 352,454 306,459 260,459 C 214,459 168,454 131,439 Z"
          fill={`url(#${id("goldBand")})`}
          stroke="#7A4B3E"
          strokeWidth="2.2"
        />

        <path
          d="M 164,366 C 142,380 132,404 134,432 C 172,447 216,452 260,452 C 304,452 348,447 386,432 C 388,404 378,380 356,366 Z"
          fill={`url(#${id("creamTier")})`}
          stroke="#7A4B3E"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path
          d="M 135,428 C 144,442 158,442 166,430 C 175,445 190,446 200,434 C 210,449 226,450 236,437 C 248,452 272,452 284,437 C 294,450 310,449 320,434 C 330,446 345,445 354,430 C 362,442 376,442 385,428"
          fill="none"
          stroke="#B68B75"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M 143,402 C 152,418 168,418 176,404 C 186,421 202,422 212,408 C 222,424 238,425 248,411 C 254,424 266,424 272,411 C 282,425 298,424 308,408 C 318,422 334,421 344,404 C 352,418 368,418 377,402"
          fill="none"
          stroke="#B68B75"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <g stroke="#CFA993" strokeWidth="1.6" strokeLinecap="round">
          <line x1="176" y1="382" x2="176" y2="404" />
          <line x1="212" y1="386" x2="212" y2="408" />
          <line x1="248" y1="388" x2="248" y2="411" />
          <line x1="272" y1="388" x2="272" y2="411" />
          <line x1="308" y1="386" x2="308" y2="408" />
          <line x1="344" y1="382" x2="344" y2="404" />
        </g>

        <path
          d="M 164,363 C 194,376 226,381 260,381 C 294,381 326,376 356,363 L 359,371 C 328,384 294,389 260,389 C 226,389 192,384 161,371 Z"
          fill={`url(#${id("goldBand")})`}
          stroke="#7A4B3E"
          strokeWidth="2.2"
        />

        <path
          d="M 184,306 C 162,320 156,348 166,365 C 195,378 227,382 260,382 C 293,382 325,378 354,365 C 364,348 358,320 336,306 Z"
          fill={`url(#${id("creamTier")})`}
          stroke="#7A4B3E"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <g fill="none" stroke="#C9A28C" strokeWidth="1.9" strokeLinecap="round">
          <path d="M 260,322 L 260,380" />
          <path d="M 240,322 C 237,340 237,360 241,379" />
          <path d="M 218,320 C 213,339 213,358 219,377" />
          <path d="M 196,316 C 188,335 188,354 196,372" />
          <path d="M 178,314 C 169,332 169,349 177,366" />
          <path d="M 280,322 C 283,340 283,360 279,379" />
          <path d="M 302,320 C 307,339 307,358 301,377" />
          <path d="M 324,316 C 332,335 332,354 324,372" />
          <path d="M 342,314 C 351,332 351,349 343,366" />
        </g>

        <path
          d="M 184,303 C 208,314 234,318 260,318 C 286,318 312,314 336,303 L 339,311 C 314,322 287,326 260,326 C 233,326 206,322 181,311 Z"
          fill={`url(#${id("goldBand")})`}
          stroke="#7A4B3E"
          strokeWidth="2.2"
        />

        <path
          d="M 206,256 C 192,268 184,286 186,304 C 210,315 235,319 260,319 C 285,319 310,315 334,304 C 336,286 328,268 314,256 Z"
          fill={`url(#${id("creamTier")})`}
          stroke="#7A4B3E"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <use href={`#${id("cute-flower")}`} transform="translate(260, 293) scale(1.15)" />
        <use href={`#${id("cute-flower")}`} transform="translate(202, 281) scale(0.78)" />
        <use href={`#${id("cute-flower")}`} transform="translate(318, 281) scale(0.78)" />
        <circle cx="226" cy="292" r="3.6" fill="#D94B40" />
        <circle cx="294" cy="292" r="3.6" fill="#D94B40" />
        <g fill="#E3AD53">
          <circle cx="238" cy="276" r="2.2" />
          <circle cx="282" cy="276" r="2.2" />
          <circle cx="218" cy="303" r="2" />
          <circle cx="302" cy="303" r="2" />
        </g>

        <path
          d="M 206,254 C 224,262 242,265 260,265 C 278,265 296,262 314,254 L 316,261 C 298,269 279,272 260,272 C 241,272 222,269 204,261 Z"
          fill={`url(#${id("redBand")})`}
          stroke="#7A4B3E"
          strokeWidth="2.2"
        />

        <path
          d="M 218,214 C 204,224 200,244 208,256 C 225,263 242,266 260,266 C 278,266 295,263 312,256 C 320,244 316,224 302,214 Z"
          fill={`url(#${id("creamTier")})`}
          stroke="#7A4B3E"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <g fill="none" stroke="#C9A28C" strokeWidth="1.7" strokeLinecap="round">
          <path d="M 260,224 L 260,264" />
          <path d="M 244,224 C 242,238 242,251 245,263" />
          <path d="M 227,222 C 222,236 222,249 227,261" />
          <path d="M 276,224 C 278,238 278,251 275,263" />
          <path d="M 293,222 C 298,236 298,249 293,261" />
        </g>

        <path
          d="M 218,212 C 232,219 246,222 260,222 C 274,222 288,219 302,212 L 304,219 C 289,226 275,229 260,229 C 245,229 231,226 216,219 Z"
          fill={`url(#${id("goldBand")})`}
          stroke="#7A4B3E"
          strokeWidth="2"
        />

        <path
          d="M 226,174 C 214,183 212,202 220,213 C 234,220 247,222 260,222 C 273,222 286,220 300,213 C 308,202 306,183 294,174 Z"
          fill={`url(#${id("creamTier")})`}
          stroke="#7A4B3E"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <g fill="none" stroke="#C9A28C" strokeWidth="1.6" strokeLinecap="round">
          <path d="M 260,182 L 260,220" />
          <path d="M 246,182 C 244,195 244,207 247,219" />
          <path d="M 232,181 C 228,194 228,206 232,217" />
          <path d="M 274,182 C 276,195 276,207 273,219" />
          <path d="M 288,181 C 292,194 292,206 288,217" />
        </g>

        <path
          d="M 226,172 C 238,178 249,180 260,180 C 271,180 282,178 294,172 L 296,178 C 283,184 271,186 260,186 C 249,186 237,184 224,178 Z"
          fill={`url(#${id("goldBand")})`}
          stroke="#7A4B3E"
          strokeWidth="2"
        />

        <path
          d="M 233,136 C 222,144 220,162 228,173 C 239,179 249,181 260,181 C 271,181 281,179 292,173 C 300,162 298,144 287,136 Z"
          fill={`url(#${id("creamTier")})`}
          stroke="#7A4B3E"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <g fill="none" stroke="#C9A28C" strokeWidth="1.5" strokeLinecap="round">
          <path d="M 260,143 L 260,179" />
          <path d="M 247,143 C 245,155 245,166 248,178" />
          <path d="M 236,143 C 233,154 233,165 237,175" />
          <path d="M 273,143 C 275,155 275,166 272,178" />
          <path d="M 284,143 C 287,154 287,165 283,175" />
        </g>

        <path
          d="M 233,134 C 242,139 251,141 260,141 C 269,141 278,139 287,134 L 288,140 C 279,145 270,147 260,147 C 250,147 241,145 232,140 Z"
          fill={`url(#${id("goldBand")})`}
          stroke="#7A4B3E"
          strokeWidth="1.9"
        />

        <path
          d="M 241,100 C 231,108 229,124 236,135 C 244,140 252,141 260,141 C 268,141 276,140 284,135 C 291,124 289,108 279,100 Z"
          fill={`url(#${id("creamTier")})`}
          stroke="#7A4B3E"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <g fill="none" stroke="#C9A28C" strokeWidth="1.4" strokeLinecap="round">
          <path d="M 260,106 L 260,139" />
          <path d="M 249,106 C 247,117 247,127 250,138" />
          <path d="M 271,106 C 273,117 273,127 270,138" />
        </g>

        <path
          d="M 241,99 C 248,103 254,104 260,104 C 266,104 272,103 279,99 L 280,104 C 273,108 266,109 260,109 C 254,109 247,108 240,104 Z"
          fill={`url(#${id("goldBand")})`}
          stroke="#7A4B3E"
          strokeWidth="1.8"
        />

        <path
          d="M 244,99 C 238,88 242,72 260,72 C 278,72 282,88 276,99 C 268,103 252,103 244,99 Z"
          fill={`url(#${id("creamTier")})`}
          stroke="#7A4B3E"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <g fill="none" stroke="#C9A28C" strokeWidth="1.4" strokeLinecap="round">
          <path d="M 260,74 L 260,100" />
          <path d="M 251,76 C 248,84 248,92 252,99" />
          <path d="M 269,76 C 272,84 272,92 268,99" />
        </g>
      </g>

      <g className="svg-accents">
        <use className="svg-sparkle" href={`#${id("sparkle")}`} transform="translate(334, 146) scale(1.1)" />
        <use className="svg-sparkle" href={`#${id("sparkle")}`} transform="translate(351, 118) scale(0.55)" />
        <use className="svg-sparkle" href={`#${id("sparkle")}`} transform="translate(136, 336) scale(1.0)" />
        <use className="svg-sparkle" href={`#${id("sparkle")}`} transform="translate(121, 366) scale(0.58)" />
        <use className="svg-sparkle" href={`#${id("sparkle")}`} transform="translate(144, 610) scale(0.62)" />
        <circle cx="204" cy="166" r="4.2" fill="#F2C8B6" />
        <circle cx="352" cy="169" r="4.4" fill="#E8C284" />
        <circle cx="394" cy="356" r="5.2" fill="#F2C8B6" />
        <circle cx="398" cy="376" r="3" fill="#E8C284" />
        <circle cx="74" cy="586" r="3.4" fill="#E8C284" />
      </g>
    </svg>
  );
}
