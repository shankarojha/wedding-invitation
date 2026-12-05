import { useId } from "react";

export default function BorKoneSvg({ className = "", ...props }) {
  const uid = useId().replace(/:/g, "");
  const id = (name) => `${uid}-${name}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 600 580"
      className={`bengali-svg bor-kone-svg ${className}`}
      role="img"
      aria-label="Illustration of a Bengali bride and groom in traditional wedding attire"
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

        <linearGradient id={id("sareeRed")} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E84333" />
          <stop offset="60%" stopColor="#CE2B1E" />
          <stop offset="100%" stopColor="#A61D14" />
        </linearGradient>

        <linearGradient id={id("veilRed")} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#DC3626" />
          <stop offset="100%" stopColor="#B02016" />
        </linearGradient>

        <linearGradient id={id("goldGrad")} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE073" />
          <stop offset="50%" stopColor="#EBB134" />
          <stop offset="100%" stopColor="#C98718" />
        </linearGradient>

        <linearGradient id={id("creamCloth")} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F4EBDD" />
          <stop offset="25%" stopColor="#FFFDF8" />
          <stop offset="75%" stopColor="#FCF7EE" />
          <stop offset="100%" stopColor="#E9DEC9" />
        </linearGradient>

        <linearGradient id={id("toporGrad")} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#EFE5D5" />
          <stop offset="30%" stopColor="#FFFFFF" />
          <stop offset="75%" stopColor="#FBF6EC" />
          <stop offset="100%" stopColor="#E3D5BE" />
        </linearGradient>

        <radialGradient id={id("blush")} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F27D6D" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#F27D6D" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g className="svg-bride" stroke="#5A332A" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M 164,195 C 154,270 138,365 130,418 C 142,436 168,448 188,452 L 252,452 C 272,448 298,436 310,418 C 302,365 286,270 276,195 C 272,155 248,142 220,142 C 192,142 168,155 164,195 Z"
          fill={`url(#${id("veilRed")})`}
          strokeWidth="2.6"
        />
        <path
          d="M 172,202 C 164,270 152,356 146,412 C 168,426 272,426 294,412 C 288,356 276,270 268,202 Z"
          fill="#8C1810"
          opacity="0.35"
          stroke="none"
        />
        <path
          d="M 134,413 C 144,360 158,266 168,195 C 172,158 194,147 220,147 C 246,147 268,158 272,195 C 282,266 296,360 306,413"
          fill="none"
          stroke={`url(#${id("goldGrad")})`}
          strokeWidth="5.5"
        />
        <path
          d="M 134,413 C 144,360 158,266 168,195 C 172,158 194,147 220,147 C 246,147 268,158 272,195 C 282,266 296,360 306,413"
          fill="none"
          stroke="#5A332A"
          strokeWidth="1.3"
        />

        <g className="svg-bride-mukut">
          <path
            d="M 186,149 C 188,136 196,130 202,135 C 204,124 210,118 214,124 C 216,112 220,106 220,106 C 220,106 224,112 226,124 C 230,118 236,124 238,135 C 244,130 252,136 254,149 C 238,142 202,142 186,149 Z"
            fill={`url(#${id("toporGrad")})`}
            strokeWidth="2.2"
          />
          <path
            d="M 214,142 C 214,128 217,120 220,116 C 223,120 226,128 226,142"
            fill="none"
            strokeWidth="1.5"
          />
          <path
            d="M 203,143 C 204,134 208,128 211,132"
            fill="none"
            strokeWidth="1.3"
          />
          <path
            d="M 237,143 C 236,134 232,128 229,132"
            fill="none"
            strokeWidth="1.3"
          />
          <circle cx="220" cy="126" r="2.2" fill="#E84333" strokeWidth="1" />
        </g>

        <path
          d="M 192,526 C 184,532 180,538 188,542 C 198,544 210,540 214,534 Z"
          fill="#9E1E14"
          strokeWidth="2.2"
        />
        <path
          d="M 248,526 C 256,532 260,538 252,542 C 242,544 230,540 226,534 Z"
          fill="#9E1E14"
          strokeWidth="2.2"
        />

        <path
          d="M 186,350 C 174,390 176,434 188,468 L 184,530 C 204,538 236,538 256,530 L 252,468 C 264,434 266,390 254,350 Z"
          fill={`url(#${id("sareeRed")})`}
          strokeWidth="2.5"
        />

        <path
          d="M 185,515 C 206,522 234,522 255,515 L 256,530 C 236,538 204,538 184,530 Z"
          fill={`url(#${id("goldGrad")})`}
          strokeWidth="2"
        />
        <path
          d="M 186,509 C 206,515 234,515 254,509"
          fill="none"
          stroke={`url(#${id("goldGrad")})`}
          strokeWidth="2.5"
        />

        <path
          d="M 182,412 C 202,400 226,386 254,364"
          fill="none"
          stroke="#8C1810"
          strokeWidth="2"
        />
        <path
          d="M 186,448 C 208,434 232,416 256,392"
          fill="none"
          stroke="#8C1810"
          strokeWidth="1.8"
        />
        <path
          d="M 214,442 L 208,528 M 226,438 L 228,530 M 238,440 L 244,528"
          fill="none"
          stroke="#8C1810"
          strokeWidth="1.7"
        />

        <path
          d="M 254,398 L 266,472 L 254,480 L 248,436 Z"
          fill={`url(#${id("sareeRed")})`}
          strokeWidth="2"
        />
        <path
          d="M 258,412 L 264,470"
          fill="none"
          stroke={`url(#${id("goldGrad")})`}
          strokeWidth="3.5"
        />

        <g fill="#F8D264" stroke="none">
          <circle cx="198" cy="390" r="2.2" />
          <circle cx="212" cy="414" r="2.2" />
          <circle cx="196" cy="430" r="2.2" />
          <circle cx="240" cy="410" r="2.2" />
          <circle cx="200" cy="472" r="2.2" />
          <circle cx="242" cy="466" r="2.2" />
          <circle cx="220" cy="488" r="2.2" />
          <circle cx="198" cy="496" r="2.2" />
          <circle cx="244" cy="494" r="2.2" />
        </g>

        <path
          d="M 182,276 C 174,294 170,318 168,334 L 188,338 L 190,352 L 250,352 L 252,338 L 272,334 C 270,318 266,294 258,276 C 242,270 198,270 182,276 Z"
          fill={`url(#${id("sareeRed")})`}
          strokeWidth="2.5"
        />

        <path
          d="M 169,316 L 190,322 L 188,334 L 167,328 Z"
          fill={`url(#${id("goldGrad")})`}
          strokeWidth="1.8"
        />
        <path
          d="M 271,316 L 250,322 L 252,334 L 273,328 Z"
          fill={`url(#${id("goldGrad")})`}
          strokeWidth="1.8"
        />

        <path
          d="M 250,275 L 266,282 C 256,318 230,354 188,384 L 182,366 C 216,338 238,308 250,275 Z"
          fill={`url(#${id("sareeRed")})`}
          strokeWidth="2.2"
        />
        <path
          d="M 248,276 C 236,308 214,338 183,366 L 188,376 C 222,348 246,314 258,279 Z"
          fill={`url(#${id("goldGrad")})`}
          strokeWidth="1.6"
        />

        <path
          d="M 246,352 L 184,462 L 188,480 L 254,368 Z"
          fill={`url(#${id("goldGrad")})`}
          strokeWidth="1.6"
        />
        <path
          d="M 244,354 L 185,456 L 186,464 L 248,360 Z"
          fill={`url(#${id("sareeRed")})`}
          stroke="none"
        />

        <path
          d="M 188,348 C 208,354 232,354 252,348 L 252,356 C 232,362 208,362 188,356 Z"
          fill={`url(#${id("goldGrad")})`}
          strokeWidth="1.8"
        />

        <path
          d="M 209,256 L 209,276 C 215,281 225,281 231,276 L 231,256 Z"
          fill={`url(#${id("skinTone")})`}
          strokeWidth="2.2"
        />

        <path
          d="M 204,272 C 214,282 226,282 236,272"
          fill="none"
          stroke={`url(#${id("goldGrad")})`}
          strokeWidth="4.5"
        />
        <path
          d="M 204,272 C 214,282 226,282 236,272"
          fill="none"
          stroke="#5A332A"
          strokeWidth="1.2"
        />
        <path
          d="M 199,276 C 208,296 232,296 241,276"
          fill="none"
          stroke={`url(#${id("goldGrad")})`}
          strokeWidth="4"
        />
        <path
          d="M 199,276 C 208,296 232,296 241,276"
          fill="none"
          stroke="#5A332A"
          strokeWidth="1.2"
        />
        <path
          d="M 196,280 C 204,316 236,316 244,280"
          fill="none"
          stroke={`url(#${id("goldGrad")})`}
          strokeWidth="3.2"
          strokeDasharray="2 3"
        />
        <circle cx="220" cy="292" r="5" fill={`url(#${id("goldGrad")})`} strokeWidth="1.5" />

        <g className="svg-bride-hands">
          <path
            d="M 173,322 C 162,342 166,356 182,354 L 214,344 L 214,330 L 186,336 Z"
            fill={`url(#${id("skinTone")})`}
            strokeWidth="2.3"
          />
          <path
            d="M 267,322 C 278,342 274,356 258,354 L 226,344 L 226,330 L 254,336 Z"
            fill={`url(#${id("skinTone")})`}
            strokeWidth="2.3"
          />

          <g strokeWidth="1.4">
            <rect
              x="195"
              y="331"
              width="15"
              height="16"
              rx="3"
              fill={`url(#${id("goldGrad")})`}
              transform="rotate(-14, 202, 339)"
            />
            <line x1="200" y1="331" x2="204" y2="346" stroke="#C62828" strokeWidth="2.4" />
            <line x1="205" y1="330" x2="209" y2="345" stroke="#FFFFFF" strokeWidth="2" />

            <rect
              x="230"
              y="331"
              width="15"
              height="16"
              rx="3"
              fill={`url(#${id("goldGrad")})`}
              transform="rotate(14, 238, 339)"
            />
            <line x1="240" y1="331" x2="236" y2="346" stroke="#C62828" strokeWidth="2.4" />
            <line x1="235" y1="330" x2="231" y2="345" stroke="#FFFFFF" strokeWidth="2" />
          </g>

          <path
            d="M 220,300 C 214,306 211,326 212,342 C 215,346 218,346 220,342 Z"
            fill={`url(#${id("skinTone")})`}
            strokeWidth="2.1"
          />
          <path
            d="M 220,300 C 226,306 229,326 228,342 C 225,346 222,346 220,342 Z"
            fill={`url(#${id("skinTone")})`}
            strokeWidth="2.1"
          />
        </g>

        {/* Stationary gold sleeve cuffs drawn over the arms */}
        <path d="M 169,316 L 190,322 L 188,334 L 167,328 Z" fill={`url(#${id("goldGrad")})`} strokeWidth="1.8" />
        <path d="M 271,316 L 250,322 L 252,334 L 273,328 Z" fill={`url(#${id("goldGrad")})`} strokeWidth="1.8" />

        <g className="svg-bride-head">
          <ellipse cx="220" cy="212" rx="52" ry="56" fill={`url(#${id("hairBrown")})`} strokeWidth="2.5" />
          <ellipse cx="174" cy="222" rx="7" ry="11" fill={`url(#${id("skinTone")})`} strokeWidth="2.2" />
          <ellipse cx="266" cy="222" rx="7" ry="11" fill={`url(#${id("skinTone")})`} strokeWidth="2.2" />

          <g fill={`url(#${id("goldGrad")})`} strokeWidth="1.6">
            <circle cx="176" cy="233" r="3.5" />
            <path d="M 172,237 L 180,237 L 183,245 C 178,247 174,247 169,245 Z" />
            <circle cx="264" cy="233" r="3.5" />
            <path d="M 260,237 L 268,237 L 271,245 C 266,247 262,247 257,245 Z" />
          </g>

          <path
            d="M 176,208 C 176,174 264,174 264,208 C 264,244 244,262 220,262 C 196,262 176,244 176,208 Z"
            fill={`url(#${id("skinTone")})`}
            strokeWidth="2.5"
          />
          <path
            d="M 173,214 C 174,172 196,156 220,156 C 244,156 266,172 267,214 C 254,198 238,186 220,180 C 202,186 186,198 173,214 Z"
            fill={`url(#${id("hairBrown")})`}
            strokeWidth="2.3"
          />
          <path
            d="M 176,204 C 188,188 204,180 220,178 C 236,180 252,188 264,204"
            fill="none"
            stroke={`url(#${id("goldGrad")})`}
            strokeWidth="2.2"
            strokeDasharray="1 3"
          />
          <line x1="220" y1="156" x2="220" y2="174" stroke={`url(#${id("goldGrad")})`} strokeWidth="2.4" />
          <circle cx="220" cy="180" r="6.8" fill={`url(#${id("goldGrad")})`} strokeWidth="1.6" />
          <circle cx="220" cy="180" r="2.6" fill="#E84333" stroke="none" />

          <ellipse cx="192" cy="232" rx="11" ry="6.5" fill={`url(#${id("blush")})`} stroke="none" />
          <ellipse cx="248" cy="232" rx="11" ry="6.5" fill={`url(#${id("blush")})`} stroke="none" />

          <path d="M 188,202 C 194,197 203,197 209,201" fill="none" stroke="#3B1E14" strokeWidth="3.2" />
          <path d="M 231,201 C 237,197 246,197 252,202" fill="none" stroke="#3B1E14" strokeWidth="3.2" />

          <circle cx="220" cy="197" r="3.4" fill="#D92B20" stroke="none" />
          <g fill="#FFFFFF" stroke="none" opacity="0.9">
            <circle cx="211" cy="195" r="1.3" />
            <circle cx="229" cy="195" r="1.3" />
            <circle cx="204" cy="193" r="1.1" />
            <circle cx="236" cy="193" r="1.1" />
          </g>

          <g className="svg-eye" data-origin="199 218">
            <ellipse cx="199" cy="218" rx="9.5" ry="10.5" fill="#FFFFFF" stroke="#4A271B" strokeWidth="1.8" />
            <ellipse cx="200" cy="218" rx="7" ry="8.2" fill="#3B1E14" stroke="none" />
            <circle cx="197" cy="214" r="2.8" fill="#FFFFFF" stroke="none" />
            <circle cx="203" cy="221" r="1.3" fill="#FFFFFF" stroke="none" />
            <path d="M 188,214 C 192,206 206,206 210,213" fill="none" stroke="#3B1E14" strokeWidth="2.8" />
          </g>
          <g className="svg-eye" data-origin="241 218">
            <ellipse cx="241" cy="218" rx="9.5" ry="10.5" fill="#FFFFFF" stroke="#4A271B" strokeWidth="1.8" />
            <ellipse cx="240" cy="218" rx="7" ry="8.2" fill="#3B1E14" stroke="none" />
            <circle cx="237" cy="214" r="2.8" fill="#FFFFFF" stroke="none" />
            <circle cx="243" cy="221" r="1.3" fill="#FFFFFF" stroke="none" />
            <path d="M 230,213 C 234,206 248,206 252,214" fill="none" stroke="#3B1E14" strokeWidth="2.8" />
          </g>

          <path d="M 218,229 C 220,231 222,231 223,229" fill="none" stroke="#9E634B" strokeWidth="1.8" />
          <path
            d="M 210,240 C 216,247 224,247 230,240 C 224,242 216,242 210,240 Z"
            fill="#D9453B"
            stroke="#7A2A22"
            strokeWidth="1.4"
          />

          <circle cx="228" cy="232" r="5.5" fill="none" stroke={`url(#${id("goldGrad")})`} strokeWidth="1.8" />
          <path
            d="M 233,234 C 244,240 256,236 264,225"
            fill="none"
            stroke={`url(#${id("goldGrad")})`}
            strokeWidth="1.5"
          />
        </g>
      </g>

      <g className="svg-groom" stroke="#5A332A" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M 354,522 C 344,528 334,534 334,539 C 342,543 358,541 366,534 L 368,522 Z"
          fill={`url(#${id("skinTone")})`}
          strokeWidth="2.2"
        />
        <path
          d="M 406,522 C 416,528 426,534 426,539 C 418,543 402,541 394,534 L 392,522 Z"
          fill={`url(#${id("skinTone")})`}
          strokeWidth="2.2"
        />

        <path
          d="M 332,456 L 344,524 C 354,528 364,526 370,520 L 380,524 L 390,520 C 396,526 406,528 416,524 L 428,456 Z"
          fill={`url(#${id("creamCloth")})`}
          strokeWidth="2.5"
        />
        <path
          d="M 338,476 C 350,486 362,488 370,482 M 341,494 C 352,502 362,504 370,498 M 344,510 C 354,516 362,516 368,512"
          fill="none"
          stroke="#B69E86"
          strokeWidth="1.8"
        />
        <path
          d="M 422,476 C 410,486 398,488 390,482 M 419,494 C 408,502 398,504 390,498 M 416,510 C 406,516 398,516 392,512"
          fill="none"
          stroke="#B69E86"
          strokeWidth="1.8"
        />
        <path
          d="M 368,464 L 368,524 C 376,527 384,527 392,524 L 392,464 Z"
          fill={`url(#${id("creamCloth")})`}
          strokeWidth="2"
        />
        <line x1="373" y1="466" x2="373" y2="524" stroke={`url(#${id("goldGrad")})`} strokeWidth="2.2" />
        <line x1="387" y1="466" x2="387" y2="524" stroke={`url(#${id("goldGrad")})`} strokeWidth="2.2" />

        <path
          d="M 334,278 C 330,334 324,404 320,460 C 354,470 406,470 440,460 C 436,404 430,334 426,278 C 404,268 356,268 334,278 Z"
          fill={`url(#${id("creamCloth")})`}
          strokeWidth="2.6"
        />
        <path
          d="M 321,452 C 354,462 406,462 439,452"
          fill="none"
          stroke={`url(#${id("goldGrad")})`}
          strokeWidth="3.2"
        />

        <path
          d="M 332,276 L 354,272 L 364,448 L 336,448 Z"
          fill={`url(#${id("creamCloth")})`}
          strokeWidth="2.2"
        />
        <path
          d="M 339,276 L 347,447 M 349,274 L 357,447"
          fill="none"
          stroke="#D5C2AA"
          strokeWidth="1.3"
        />
        <path
          d="M 337,438 L 363,438 M 337,444 L 363,444"
          fill="none"
          stroke={`url(#${id("goldGrad")})`}
          strokeWidth="2.6"
        />

        <path
          d="M 364,262 L 364,278 L 380,284 L 396,278 L 396,262 Z"
          fill={`url(#${id("creamCloth")})`}
          strokeWidth="2.2"
        />
        <line x1="380" y1="284" x2="380" y2="334" stroke="#7A5A46" strokeWidth="1.8" />
        <circle cx="380" cy="296" r="2" fill="#C9A26B" stroke="none" />
        <circle cx="380" cy="308" r="2" fill="#C9A26B" stroke="none" />

        <g className="svg-garland">
          <path
            d="M 362,274 C 354,316 356,374 368,408 C 374,420 386,420 392,408 C 404,374 406,316 398,274"
            fill="none"
            stroke="#5A332A"
            strokeWidth="14.5"
          />
          <path
            d="M 362,274 C 354,316 356,374 368,408 C 374,420 386,420 392,408 C 404,374 406,316 398,274"
            fill="none"
            stroke="#FFFDF8"
            strokeWidth="10.5"
            strokeDasharray="6 4"
          />
          <path
            d="M 362,274 C 354,316 356,374 368,408 C 374,420 386,420 392,408 C 404,374 406,316 398,274"
            fill="none"
            stroke="#F4EBDD"
            strokeWidth="7"
          />
          <circle cx="358" cy="288" r="6" fill="#D93B2E" strokeWidth="1.6" />
          <circle cx="402" cy="288" r="6" fill="#D93B2E" strokeWidth="1.6" />
          <circle cx="360" cy="356" r="5.5" fill="#D93B2E" strokeWidth="1.6" />
          <circle cx="400" cy="356" r="5.5" fill="#D93B2E" strokeWidth="1.6" />
          <circle cx="375" cy="422" r="5.5" fill="#D93B2E" strokeWidth="1.6" />
          <circle cx="385" cy="422" r="5.5" fill="#D93B2E" strokeWidth="1.6" />
        </g>

        <g className="svg-groom-hands">
          <path
            d="M 334,280 C 318,302 310,334 312,350 C 314,362 328,364 344,360 L 372,350 L 372,332 L 336,336 C 338,322 342,306 346,294"
            fill={`url(#${id("creamCloth")})`}
            strokeWidth="2.5"
          />
          <line x1="366" y1="333" x2="366" y2="351" stroke={`url(#${id("goldGrad")})`} strokeWidth="3.2" />

          <path
            d="M 426,280 C 442,302 450,334 448,350 C 446,362 432,364 416,360 L 388,350 L 388,332 L 424,336 C 422,322 418,306 414,294"
            fill={`url(#${id("creamCloth")})`}
            strokeWidth="2.5"
          />
          <line x1="394" y1="333" x2="394" y2="351" stroke={`url(#${id("goldGrad")})`} strokeWidth="3.2" />

          <path
            d="M 380,298 C 373,305 370,326 371,344 C 374,349 378,349 380,344 Z"
            fill={`url(#${id("skinTone")})`}
            strokeWidth="2.2"
          />
          <path
            d="M 380,298 C 387,305 390,326 389,344 C 386,349 382,349 380,344 Z"
            fill={`url(#${id("skinTone")})`}
            strokeWidth="2.2"
          />
        </g>

        <path
          d="M 369,252 L 369,272 C 375,277 385,277 391,272 L 391,252 Z"
          fill={`url(#${id("skinTone")})`}
          strokeWidth="2.2"
        />

        <g className="svg-groom-head">
          <ellipse cx="328" cy="214" rx="8.5" ry="12.5" fill={`url(#${id("skinTone")})`} strokeWidth="2.4" />
          <path d="M 326,210 C 324,214 326,218 329,218" fill="none" stroke="#A66B4F" strokeWidth="1.6" />
          <ellipse cx="432" cy="214" rx="8.5" ry="12.5" fill={`url(#${id("skinTone")})`} strokeWidth="2.4" />
          <path d="M 434,210 C 436,214 434,218 431,218" fill="none" stroke="#A66B4F" strokeWidth="1.6" />

          <path
            d="M 332,196 C 332,162 428,162 428,196 C 428,236 408,260 380,260 C 352,260 332,236 332,196 Z"
            fill={`url(#${id("skinTone")})`}
            strokeWidth="2.6"
          />
          <path
            d="M 335,222 C 338,244 358,260 380,260 C 402,260 422,244 425,222 C 414,234 402,238 394,234 C 388,229 372,229 366,234 C 358,238 346,234 335,222 Z"
            fill="#8E6C58"
            opacity="0.58"
            stroke="#6E4F3D"
            strokeWidth="1.6"
          />
          <path
            d="M 366,237 C 373,234 387,234 394,237 C 392,245 386,249 380,249 C 374,249 368,245 366,237 Z"
            fill="#F5C19B"
            opacity="0.65"
            stroke="none"
          />

          <path
            d="M 326,174 C 325,190 328,202 332,206 C 335,194 338,184 342,178 C 352,170 364,174 378,174 C 394,174 408,168 418,178 C 422,184 425,194 428,206 C 432,202 435,190 434,174 Z"
            fill={`url(#${id("hairBrown")})`}
            strokeWidth="2.2"
          />

          <ellipse cx="348" cy="224" rx="11" ry="6.5" fill={`url(#${id("blush")})`} stroke="none" />
          <ellipse cx="412" cy="224" rx="11" ry="6.5" fill={`url(#${id("blush")})`} stroke="none" />

          <path d="M 344,193 C 351,187 362,187 368,191" fill="none" stroke="#3B1E14" strokeWidth="4" />
          <path d="M 392,191 C 398,187 409,187 416,193" fill="none" stroke="#3B1E14" strokeWidth="4" />

          <g className="svg-eye" data-origin="357 210">
            <ellipse cx="357" cy="210" rx="9.5" ry="10.5" fill="#FFFFFF" stroke="#4A271B" strokeWidth="1.8" />
            <ellipse cx="358" cy="210" rx="7.2" ry="8.4" fill="#3B1E14" stroke="none" />
            <circle cx="355" cy="206" r="2.8" fill="#FFFFFF" stroke="none" />
            <circle cx="361" cy="213" r="1.3" fill="#FFFFFF" stroke="none" />
          </g>
          <g className="svg-eye" data-origin="403 210">
            <ellipse cx="403" cy="210" rx="9.5" ry="10.5" fill="#FFFFFF" stroke="#4A271B" strokeWidth="1.8" />
            <ellipse cx="402" cy="210" rx="7.2" ry="8.4" fill="#3B1E14" stroke="none" />
            <circle cx="399" cy="206" r="2.8" fill="#FFFFFF" stroke="none" />
            <circle cx="405" cy="213" r="1.3" fill="#FFFFFF" stroke="none" />
          </g>

          <path d="M 378,222 C 380,224 382,224 384,222" fill="none" stroke="#9E634B" strokeWidth="2" />
          <path d="M 368,236 C 375,243 385,243 392,236" fill="none" stroke="#6E4434" strokeWidth="2.2" />

          <g className="svg-topor-tassels">
            <path d="M 324,180 L 318,284" fill="none" stroke="#5A332A" strokeWidth="4.5" />
            <path d="M 324,180 L 318,284" fill="none" stroke="#F7EFE2" strokeWidth="2.2" />
            <circle cx="318" cy="286" r="3.6" fill={`url(#${id("goldGrad")})`} strokeWidth="1.5" />

            <path d="M 436,180 L 442,284" fill="none" stroke="#5A332A" strokeWidth="4.5" />
            <path d="M 436,180 L 442,284" fill="none" stroke="#F7EFE2" strokeWidth="2.2" />
            <circle cx="442" cy="286" r="3.6" fill={`url(#${id("goldGrad")})`} strokeWidth="1.5" />
          </g>

          <g className="svg-groom-topor">
            <path
              d="M 380,34 C 370,46 361,60 356,74 C 372,70 388,70 404,74 C 399,60 390,46 380,34 Z"
              fill={`url(#${id("toporGrad")})`}
              strokeWidth="2.4"
            />
            <path
              d="M 356,74 C 350,86 346,98 344,110 C 368,103 392,103 416,110 C 414,98 410,86 404,74 C 388,69 372,69 356,74 Z"
              fill={`url(#${id("toporGrad")})`}
              strokeWidth="2.4"
            />
            <path
              d="M 344,110 C 337,124 331,138 327,154 C 362,143 398,143 433,154 C 429,138 423,124 416,110 C 392,102 368,102 344,110 Z"
              fill={`url(#${id("toporGrad")})`}
              strokeWidth="2.5"
            />
            <path
              d="M 327,154 C 324,162 321,170 319,179 C 356,161 404,161 441,179 C 439,170 436,162 433,154 C 398,142 362,142 327,154 Z"
              fill={`url(#${id("toporGrad")})`}
              strokeWidth="2.5"
            />
            <path
              d="M 319,179 C 356,161 404,161 441,179 L 440,185 C 404,167 356,167 320,185 Z"
              fill="#EFE4D2"
              strokeWidth="2.2"
            />
          </g>
        </g>
      </g>
    </svg>
  );
}
