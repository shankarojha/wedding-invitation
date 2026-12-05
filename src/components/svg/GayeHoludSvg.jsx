import { useId } from "react";

export default function GayeHoludSvg({ className = "", ...props }) {
  const uid = useId().replace(/:/g, "");
  const id = (name) => `${uid}-${name}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 600 560"
      className={`bengali-svg gaye-holud-svg ${className}`}
      role="img"
      aria-label="Gaye Holud ceremony illustration showing turmeric application"
      {...props}
    >
      <defs>
        <linearGradient id={id("skinTone")} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FCD5B5" />
          <stop offset="100%" stopColor="#F5BA92" />
        </linearGradient>

        <linearGradient id={id("hairBrown")} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4A271B" />
          <stop offset="100%" stopColor="#2E160E" />
        </linearGradient>

        <linearGradient id={id("sareeYellow")} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFE259" />
          <stop offset="60%" stopColor="#F8C630" />
          <stop offset="100%" stopColor="#E5A215" />
        </linearGradient>

        <linearGradient id={id("panjabiYellow")} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F7C73B" />
          <stop offset="30%" stopColor="#FFE675" />
          <stop offset="75%" stopColor="#FCD654" />
          <stop offset="100%" stopColor="#E8A91E" />
        </linearGradient>

        <linearGradient id={id("borderRed")} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E84333" />
          <stop offset="100%" stopColor="#B82116" />
        </linearGradient>

        <linearGradient id={id("creamCloth")} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F4EBDD" />
          <stop offset="25%" stopColor="#FFFDF8" />
          <stop offset="75%" stopColor="#FCF7EE" />
          <stop offset="100%" stopColor="#E9DEC9" />
        </linearGradient>

        <linearGradient id={id("brassGrad")} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE073" />
          <stop offset="50%" stopColor="#DFA128" />
          <stop offset="100%" stopColor="#A86E10" />
        </linearGradient>

        <linearGradient id={id("holudPaste")} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFD426" />
          <stop offset="100%" stopColor="#F29F05" />
        </linearGradient>

        <radialGradient id={id("blush")} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F27D6D" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#F27D6D" stopOpacity="0" />
        </radialGradient>

        <g id={id("marigold")}>
          <circle cx="0" cy="0" r="8" fill="#FF8C1A" stroke="#5A332A" strokeWidth="1.4" />
          <circle cx="0" cy="0" r="5" fill="#FFB830" stroke="none" />
          <circle cx="0" cy="0" r="2.2" fill="#E65C00" stroke="none" />
        </g>

        <path
          id={id("sparkle")}
          d="M 0,-11 C 1.6,-3.5 3.5,-1.6 11,0 C 3.5,1.6 1.6,3.5 0,11 C -1.6,3.5 -3.5,1.6 -11,0 C -3.5,-1.6 -1.6,-3.5 0,-11 Z"
          fill="#F2C25B"
        />
      </defs>

      <g className="svg-bride" stroke="#5A332A" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="206" cy="222" rx="55" ry="56" fill={`url(#${id("hairBrown")})`} strokeWidth="2.5" />
        <path
          d="M 164,252 C 154,288 156,334 166,368 L 246,368 C 256,334 258,288 248,252 Z"
          fill={`url(#${id("hairBrown")})`}
          strokeWidth="2.4"
        />

        <path
          d="M 178,522 C 170,528 166,534 174,538 C 184,540 196,536 200,530 Z"
          fill={`url(#${id("skinTone")})`}
          strokeWidth="2.2"
        />
        <path d="M 171,535 C 178,539 188,538 197,533" fill="none" stroke="#D92B20" strokeWidth="2.6" />
        <path
          d="M 234,522 C 242,528 246,534 238,538 C 228,540 216,536 212,530 Z"
          fill={`url(#${id("skinTone")})`}
          strokeWidth="2.2"
        />
        <path d="M 241,535 C 234,539 224,538 215,533" fill="none" stroke="#D92B20" strokeWidth="2.6" />

        <path
          d="M 172,358 C 160,396 162,438 174,472 L 170,526 C 190,534 222,534 242,526 L 238,472 C 250,438 252,396 240,358 Z"
          fill={`url(#${id("sareeYellow")})`}
          strokeWidth="2.5"
        />

        <path
          d="M 171,510 C 192,517 220,517 241,510 L 242,526 C 222,534 190,534 170,526 Z"
          fill={`url(#${id("borderRed")})`}
          strokeWidth="2"
        />
        <path d="M 172,504 C 192,510 220,510 240,504" fill="none" stroke="#D92B20" strokeWidth="2" />

        <path d="M 168,418 C 188,406 212,392 240,372" fill="none" stroke="#C98A12" strokeWidth="1.9" />
        <path d="M 172,452 C 194,438 218,422 242,400" fill="none" stroke="#C98A12" strokeWidth="1.7" />
        <path
          d="M 200,446 L 194,524 M 212,442 L 214,526 M 224,444 L 230,524"
          fill="none"
          stroke="#C98A12"
          strokeWidth="1.6"
        />

        <g className="svg-holud-bowl-hands">
          <path
            d="M 159,332 C 148,352 156,368 176,368 L 204,364 L 204,350 L 174,350 Z"
            fill={`url(#${id("skinTone")})`}
            strokeWidth="2.3"
          />
          <path
            d="M 253,332 C 264,352 256,368 236,368 L 208,364 L 208,350 L 238,350 Z"
            fill={`url(#${id("skinTone")})`}
            strokeWidth="2.3"
          />

          <g strokeWidth="1.3">
            <circle cx="185" cy="356" r="4.5" fill="#FFFDF8" />
            <circle cx="190" cy="360" r="4.5" fill="#FF9924" />
            <circle cx="227" cy="356" r="4.5" fill="#FFFDF8" />
            <circle cx="222" cy="360" r="4.5" fill="#FF9924" />
          </g>

          <g className="svg-holud-bowl" transform="translate(206, 354)">
            <path
              d="M -16,-3 C -11,-15 11,-15 16,-3 Z"
              fill={`url(#${id("holudPaste")})`}
              stroke="#9E6208"
              strokeWidth="1.6"
            />
            <path
              d="M -20,-3 C -20,10 -11,16 0,16 C 11,16 20,10 20,-3 Z"
              fill={`url(#${id("brassGrad")})`}
              stroke="#5A332A"
              strokeWidth="2.1"
            />
            <ellipse
              cx="0"
              cy="-3"
              rx="20"
              ry="4.2"
              fill={`url(#${id("brassGrad")})`}
              stroke="#5A332A"
              strokeWidth="1.6"
            />
          </g>

          <ellipse cx="188" cy="360" rx="8" ry="6.5" fill={`url(#${id("skinTone")})`} strokeWidth="2" />
          <ellipse cx="224" cy="360" rx="8" ry="6.5" fill={`url(#${id("skinTone")})`} strokeWidth="2" />
        </g>

        <path
          d="M 168,286 C 160,304 156,326 154,342 L 174,346 L 176,360 L 236,360 L 238,346 L 258,342 C 256,326 252,304 244,286 C 228,280 184,280 168,286 Z"
          fill={`url(#${id("borderRed")})`}
          strokeWidth="2.5"
        />

        <path
          d="M 236,285 L 252,292 C 242,326 216,360 174,390 L 168,372 C 202,346 224,316 236,285 Z"
          fill={`url(#${id("sareeYellow")})`}
          strokeWidth="2.2"
        />
        <path
          d="M 234,286 C 222,316 200,346 169,372 L 174,382 C 208,356 232,322 244,289 Z"
          fill={`url(#${id("borderRed")})`}
          strokeWidth="1.6"
        />

        <path
          d="M 232,360 L 170,464 L 174,480 L 240,376 Z"
          fill={`url(#${id("borderRed")})`}
          strokeWidth="1.6"
        />
        <path
          d="M 230,362 L 171,458 L 172,466 L 234,368 Z"
          fill={`url(#${id("sareeYellow")})`}
          stroke="none"
        />

        <path
          d="M 195,266 L 195,286 C 201,291 211,291 217,286 L 217,266 Z"
          fill={`url(#${id("skinTone")})`}
          strokeWidth="2.2"
        />

        <g className="svg-bride-floral-necklace">
          <path
            d="M 186,282 C 196,304 216,304 226,282"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="7.5"
            strokeDasharray="1 6"
          />
          <path d="M 186,282 C 196,304 216,304 226,282" fill="none" stroke="#5A332A" strokeWidth="1.2" />
          <use href={`#${id("marigold")}`} transform="translate(206, 299) scale(0.85)" />
          <use href={`#${id("marigold")}`} transform="translate(193, 292) scale(0.65)" />
          <use href={`#${id("marigold")}`} transform="translate(219, 292) scale(0.65)" />
        </g>

        <g className="svg-bride-head">
          <ellipse cx="160" cy="232" rx="7" ry="10.5" fill={`url(#${id("skinTone")})`} strokeWidth="2.2" />
          <ellipse cx="252" cy="232" rx="7" ry="10.5" fill={`url(#${id("skinTone")})`} strokeWidth="2.2" />
          <use href={`#${id("marigold")}`} transform="translate(161, 246) scale(0.75)" />
          <use href={`#${id("marigold")}`} transform="translate(251, 246) scale(0.75)" />

          <path
            d="M 162,218 C 162,184 250,184 250,218 C 250,254 230,272 206,272 C 182,272 162,254 162,218 Z"
            fill={`url(#${id("skinTone")})`}
            strokeWidth="2.5"
          />
          <path
            d="M 159,224 C 160,182 182,166 206,166 C 230,166 252,182 253,224 C 240,208 224,196 206,190 C 188,196 172,208 159,224 Z"
            fill={`url(#${id("hairBrown")})`}
            strokeWidth="2.3"
          />

          <g>
            <path d="M 166,192 C 180,164 232,164 246,192" fill="none" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" />
            <path d="M 166,192 C 180,164 232,164 246,192" fill="none" stroke="#5A332A" strokeWidth="1.8" />
            <use href={`#${id("marigold")}`} transform="translate(206, 168) scale(1.0)" />
            <use href={`#${id("marigold")}`} transform="translate(184, 174) scale(0.8)" />
            <use href={`#${id("marigold")}`} transform="translate(228, 174) scale(0.8)" />
            <circle cx="195" cy="170" r="3.5" fill="#FFFDF8" strokeWidth="1.2" />
            <circle cx="217" cy="170" r="3.5" fill="#FFFDF8" strokeWidth="1.2" />
            <circle cx="172" cy="184" r="3.5" fill="#FFFDF8" strokeWidth="1.2" />
            <circle cx="240" cy="184" r="3.5" fill="#FFFDF8" strokeWidth="1.2" />
          </g>

          <ellipse cx="180" cy="242" rx="11" ry="6.5" fill={`url(#${id("blush")})`} stroke="none" />
          <ellipse cx="232" cy="242" rx="11" ry="6.5" fill={`url(#${id("blush")})`} stroke="none" />

          <path
            className="svg-holud-cheek-left"
            d="M 173,238 C 179,235 186,238 189,243 C 184,246 176,246 172,242 Z"
            fill={`url(#${id("holudPaste")})`}
            opacity="0.88"
            stroke="none"
          />
          <path
            className="svg-holud-cheek-right"
            d="M 224,242 C 228,236 236,235 241,240 C 238,245 230,247 224,242 Z"
            fill={`url(#${id("holudPaste")})`}
            opacity="0.88"
            stroke="none"
          />

          <path d="M 175,212 C 181,207 190,207 196,211" fill="none" stroke="#3B1E14" strokeWidth="3" />
          <path d="M 216,211 C 222,207 231,207 237,212" fill="none" stroke="#3B1E14" strokeWidth="3" />
          <circle cx="206" cy="207" r="3.4" fill="#D92B20" stroke="none" />

          <path d="M 177,227 C 182,220 191,220 196,227" fill="none" stroke="#3B1E14" strokeWidth="2.9" />
          <path d="M 216,227 C 221,220 230,220 235,227" fill="none" stroke="#3B1E14" strokeWidth="2.9" />

          <path d="M 204,237 C 206,239 208,239 209,237" fill="none" stroke="#9E634B" strokeWidth="1.8" />
          <path d="M 196,246 C 202,256 210,256 216,246 Z" fill="#D9453B" stroke="#7A2A22" strokeWidth="1.5" />
        </g>
      </g>

      <g className="svg-groom" stroke="#5A332A" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M 372,518 C 362,524 352,530 352,535 C 360,539 376,537 384,530 L 386,518 Z"
          fill={`url(#${id("skinTone")})`}
          strokeWidth="2.2"
        />
        <path
          d="M 424,518 C 434,524 444,530 444,535 C 436,539 420,537 412,530 L 410,518 Z"
          fill={`url(#${id("skinTone")})`}
          strokeWidth="2.2"
        />

        <path
          d="M 350,452 L 362,520 C 372,524 382,522 388,516 L 398,520 L 408,516 C 414,522 424,524 434,520 L 446,452 Z"
          fill={`url(#${id("creamCloth")})`}
          strokeWidth="2.5"
        />
        <path
          d="M 356,472 C 368,482 380,484 388,478 M 359,490 C 370,498 380,500 388,494 M 362,506 C 372,512 380,512 386,508"
          fill="none"
          stroke="#B69E86"
          strokeWidth="1.8"
        />
        <path
          d="M 440,472 C 428,482 416,484 408,478 M 437,490 C 426,498 416,500 408,494 M 434,506 C 424,512 416,512 410,508"
          fill="none"
          stroke="#B69E86"
          strokeWidth="1.8"
        />
        <path
          d="M 386,460 L 386,520 C 394,523 402,523 410,520 L 410,460 Z"
          fill={`url(#${id("creamCloth")})`}
          strokeWidth="2"
        />
        <line x1="391" y1="462" x2="391" y2="520" stroke="#D92B20" strokeWidth="2" />
        <line x1="405" y1="462" x2="405" y2="520" stroke="#D92B20" strokeWidth="2" />

        <path
          d="M 352,276 C 348,332 342,402 338,456 C 372,466 424,466 458,456 C 454,402 448,332 444,276 C 422,266 374,266 352,276 Z"
          fill={`url(#${id("panjabiYellow")})`}
          strokeWidth="2.6"
        />
        <path
          d="M 339,448 C 372,458 424,458 457,448"
          fill="none"
          stroke={`url(#${id("borderRed")})`}
          strokeWidth="3.2"
        />

        <path
          d="M 382,260 L 382,276 L 398,282 L 414,276 L 414,260 Z"
          fill={`url(#${id("panjabiYellow")})`}
          strokeWidth="2.2"
        />
        <line x1="398" y1="282" x2="398" y2="332" stroke="#9E6208" strokeWidth="1.8" />
        <circle cx="398" cy="296" r="2.2" fill="#D92B20" stroke="none" />
        <circle cx="398" cy="308" r="2.2" fill="#D92B20" stroke="none" />

        <g className="svg-garland">
          <path
            d="M 380,272 C 372,312 374,364 386,396 C 392,408 404,408 410,396 C 422,364 424,312 416,272"
            fill="none"
            stroke="#5A332A"
            strokeWidth="14.5"
          />
          <path
            d="M 380,272 C 372,312 374,364 386,396 C 392,408 404,408 410,396 C 422,364 424,312 416,272"
            fill="none"
            stroke="#FF8C1A"
            strokeWidth="10.5"
            strokeDasharray="8 6"
          />
          <path
            d="M 380,272 C 372,312 374,364 386,396 C 392,408 404,408 410,396 C 422,364 424,312 416,272"
            fill="none"
            stroke="#FFD036"
            strokeWidth="6.5"
            strokeDasharray="6 8"
          />
          <use href={`#${id("marigold")}`} transform="translate(398, 408) scale(0.95)" />
        </g>

        <path
          d="M 442,278 C 460,304 468,334 462,356 C 456,368 442,368 432,360 L 434,342 C 440,342 444,334 440,316 L 432,296"
          fill={`url(#${id("panjabiYellow")})`}
          strokeWidth="2.5"
        />
        <ellipse cx="430" cy="354" rx="9" ry="8" fill={`url(#${id("skinTone")})`} strokeWidth="2.1" />

        <path
          d="M 387,250 L 387,270 C 393,275 403,275 409,270 L 409,250 Z"
          fill={`url(#${id("skinTone")})`}
          strokeWidth="2.2"
        />

        <g className="svg-groom-head">
          <ellipse cx="346" cy="212" rx="8.5" ry="12" fill={`url(#${id("skinTone")})`} strokeWidth="2.4" />
          <ellipse cx="450" cy="212" rx="8.5" ry="12" fill={`url(#${id("skinTone")})`} strokeWidth="2.4" />

          <path
            d="M 350,194 C 350,160 446,160 446,194 C 446,234 426,258 398,258 C 370,258 350,234 350,194 Z"
            fill={`url(#${id("skinTone")})`}
            strokeWidth="2.6"
          />
          <path
            d="M 353,220 C 356,242 376,258 398,258 C 420,258 440,242 443,220 C 432,232 420,236 412,232 C 406,227 390,227 384,232 C 376,236 364,232 353,220 Z"
            fill="#8E6C58"
            opacity="0.58"
            stroke="#6E4F3D"
            strokeWidth="1.6"
          />
          <path
            d="M 384,235 C 391,232 405,232 412,235 C 410,243 404,247 398,247 C 392,247 386,243 384,235 Z"
            fill="#F5C19B"
            opacity="0.65"
            stroke="none"
          />

          <path
            d="M 344,204 C 338,180 348,148 378,142 C 408,136 440,148 450,174 C 454,186 452,198 448,204 C 444,190 438,178 426,174 C 410,168 392,174 374,174 C 358,174 350,188 344,204 Z"
            fill={`url(#${id("hairBrown")})`}
            strokeWidth="2.5"
          />
          <path d="M 368,154 C 382,148 402,148 418,154" fill="none" stroke="#6B3D2C" strokeWidth="2.4" />

          <ellipse cx="364" cy="222" rx="11" ry="6.5" fill={`url(#${id("blush")})`} stroke="none" />
          <ellipse cx="428" cy="222" rx="11" ry="6.5" fill={`url(#${id("blush")})`} stroke="none" />
          <path
            d="M 356,219 C 362,216 370,218 373,223 C 368,227 360,226 355,222 Z"
            fill={`url(#${id("holudPaste")})`}
            opacity="0.9"
            stroke="none"
          />
          <path
            d="M 420,223 C 424,217 432,216 437,221 C 434,226 426,228 420,223 Z"
            fill={`url(#${id("holudPaste")})`}
            opacity="0.9"
            stroke="none"
          />

          <path d="M 360,191 C 367,185 378,185 384,189" fill="none" stroke="#3B1E14" strokeWidth="3.8" />
          <path d="M 408,189 C 414,185 425,185 432,191" fill="none" stroke="#3B1E14" strokeWidth="3.8" />

          <g className="svg-eye" data-origin="373 208">
            <ellipse cx="373" cy="208" rx="9.5" ry="10.5" fill="#FFFFFF" stroke="#4A271B" strokeWidth="1.8" />
            <ellipse cx="370" cy="208" rx="7" ry="8.2" fill="#3B1E14" stroke="none" />
            <circle cx="367" cy="204" r="2.7" fill="#FFFFFF" stroke="none" />
            <circle cx="373" cy="211" r="1.3" fill="#FFFFFF" stroke="none" />
          </g>
          <g className="svg-eye" data-origin="419 208">
            <ellipse cx="419" cy="208" rx="9.5" ry="10.5" fill="#FFFFFF" stroke="#4A271B" strokeWidth="1.8" />
            <ellipse cx="416" cy="208" rx="7" ry="8.2" fill="#3B1E14" stroke="none" />
            <circle cx="413" cy="204" r="2.7" fill="#FFFFFF" stroke="none" />
            <circle cx="419" cy="211" r="1.3" fill="#FFFFFF" stroke="none" />
          </g>

          <path d="M 394,220 C 396,222 398,222 400,220" fill="none" stroke="#9E634B" strokeWidth="2" />
          <path d="M 384,234 C 391,243 401,243 408,234" fill="none" stroke="#6E4434" strokeWidth="2.4" />
        </g>

        <g className="svg-holud-arm">
          <path
            d="M 358,292 C 324,290 296,274 268,252 L 256,242 L 266,228 L 286,240 C 310,256 334,271 358,274 A 9.5,9.5 0 0 1 358,292 Z"
            fill={`url(#${id("panjabiYellow")})`}
            stroke="none"
          />
          <path
            d="M 353,291 C 324,289 296,274 268,252 L 256,242 L 266,228 L 286,240 C 310,256 334,271 356,274"
            fill="none"
            stroke="#5A332A"
            strokeWidth="2.5"
          />
          <path d="M 259,244 L 269,230" fill="none" stroke={`url(#${id("borderRed")})`} strokeWidth="3.6" />
          <path
            d="M 262,234 C 254,228 244,228 236,232 C 232,235 232,239 236,241 C 242,243 248,242 254,242 C 258,243 262,241 264,238 Z"
            fill={`url(#${id("skinTone")})`}
            strokeWidth="2.1"
          />
          <circle cx="235" cy="236" r="4" fill={`url(#${id("holudPaste")})`} stroke="#B8760A" strokeWidth="1" />
        </g>
      </g>

      <g className="svg-accents">
        <ellipse
          className="svg-petal"
          cx="294"
          cy="166"
          rx="7"
          ry="4"
          fill="#FF9924"
          stroke="#5A332A"
          strokeWidth="1.3"
          transform="rotate(-25, 294, 166)"
        />
        <ellipse
          className="svg-petal"
          cx="316"
          cy="192"
          rx="6"
          ry="3.5"
          fill="#FFD036"
          stroke="#5A332A"
          strokeWidth="1.3"
          transform="rotate(30, 316, 192)"
        />
        <ellipse
          className="svg-petal"
          cx="282"
          cy="206"
          rx="5.5"
          ry="3.2"
          fill="#FF7B1A"
          stroke="#5A332A"
          strokeWidth="1.3"
          transform="rotate(15, 282, 206)"
        />
        <ellipse
          className="svg-petal"
          cx="144"
          cy="176"
          rx="6"
          ry="3.5"
          fill="#FFD036"
          stroke="#5A332A"
          strokeWidth="1.3"
          transform="rotate(-40, 144, 176)"
        />
        <ellipse
          className="svg-petal"
          cx="468"
          cy="184"
          rx="6.5"
          ry="3.5"
          fill="#FF9924"
          stroke="#5A332A"
          strokeWidth="1.3"
          transform="rotate(35, 468, 184)"
        />

        <use className="svg-sparkle" href={`#${id("sparkle")}`} transform="translate(298, 138) scale(0.75)" />
        <use className="svg-sparkle" href={`#${id("sparkle")}`} transform="translate(262, 168) scale(0.55)" />
        <use className="svg-sparkle" href={`#${id("sparkle")}`} transform="translate(326, 158) scale(0.6)" />
        <use className="svg-sparkle" href={`#${id("sparkle")}`} transform="translate(128, 224) scale(0.6)" />
        <use className="svg-sparkle" href={`#${id("sparkle")}`} transform="translate(476, 228) scale(0.65)" />
      </g>
    </svg>
  );
}
