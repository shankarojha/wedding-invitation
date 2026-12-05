import { useId } from "react";

export default function SubhoDrishtiSvg({ className = "", ...props }) {
  const uid = useId().replace(/:/g, "");
  const id = (name) => `${uid}-${name}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 600 560"
      className={`bengali-svg subho-drishti-svg ${className}`}
      role="img"
      aria-label="Subho Drishti ceremony illustration with bride parting betel leaves"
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

        <linearGradient id={id("paanGreen")} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#68B857" />
          <stop offset="55%" stopColor="#439639" />
          <stop offset="100%" stopColor="#2B6E24" />
        </linearGradient>

        <radialGradient id={id("blush")} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F27D6D" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#F27D6D" stopOpacity="0" />
        </radialGradient>

        <path
          id={id("sparkle")}
          d="M 0,-11 C 1.6,-3.5 3.5,-1.6 11,0 C 3.5,1.6 1.6,3.5 0,11 C -1.6,3.5 -3.5,1.6 -11,0 C -3.5,-1.6 -1.6,-3.5 0,-11 Z"
          fill="#F2C25B"
        />

        <g id={id("paan-leaf")}>
          <path d="M 0,24 L 0,34" fill="none" stroke="#3D6B2A" strokeWidth="3" strokeLinecap="round" />
          <path
            d="M 0,-36 C 14,-22 28,-4 26,12 C 24,24 12,30 0,24 C -12,30 -24,24 -26,12 C -28,-4 -14,-22 0,-36 Z"
            fill={`url(#${id("paanGreen")})`}
            stroke="#5A332A"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M 0,-30 L 0,22"
            fill="none"
            stroke="#9EE08E"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.8"
          />
          <path
            d="M 0,14 C 9,12 16,6 19,-2 M 0,4 C 8,1 14,-5 16,-12 M 0,-8 C 6,-11 10,-16 11,-21"
            fill="none"
            stroke="#9EE08E"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.7"
          />
          <path
            d="M 0,14 C -9,12 -16,6 -19,-2 M 0,4 C -8,1 -14,-5 -16,-12 M 0,-8 C -6,-11 -10,-16 -11,-21"
            fill="none"
            stroke="#9EE08E"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.7"
          />
        </g>
      </defs>

      <g className="svg-bride" stroke="#5A332A" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M 150,205 C 138,278 122,372 114,424 C 128,442 154,454 176,458 L 240,458 C 260,454 284,442 296,424 C 288,372 272,278 262,205 C 258,164 234,152 206,152 C 178,152 154,164 150,205 Z"
          fill={`url(#${id("veilRed")})`}
          strokeWidth="2.6"
        />
        <path
          d="M 158,212 C 150,278 138,364 132,418 C 154,432 258,432 280,418 C 274,364 262,278 254,212 Z"
          fill="#8C1810"
          opacity="0.34"
          stroke="none"
        />
        <path
          d="M 118,419 C 128,366 142,274 154,205 C 158,168 180,157 206,157 C 232,157 254,168 258,205 C 268,274 282,366 292,419"
          fill="none"
          stroke={`url(#${id("goldGrad")})`}
          strokeWidth="5.2"
        />
        <path
          d="M 118,419 C 128,366 142,274 154,205 C 158,168 180,157 206,157 C 232,157 254,168 258,205 C 268,274 282,366 292,419"
          fill="none"
          stroke="#5A332A"
          strokeWidth="1.3"
        />

        <g className="svg-bride-mukut" transform="translate(-14, 8)">
          <path
            d="M 186,151 C 188,138 196,132 202,137 C 204,126 210,120 214,126 C 216,114 220,108 220,108 C 220,108 224,114 226,126 C 230,120 236,126 238,137 C 244,132 252,138 254,151 C 238,144 202,144 186,151 Z"
            fill={`url(#${id("toporGrad")})`}
            strokeWidth="2.2"
          />
          <path
            d="M 214,144 C 214,130 217,122 220,118 C 223,122 226,130 226,144"
            fill="none"
            strokeWidth="1.5"
          />
          <path d="M 203,145 C 204,136 208,130 211,134" fill="none" strokeWidth="1.3" />
          <path d="M 237,145 C 236,136 232,130 229,134" fill="none" strokeWidth="1.3" />
          <circle cx="220" cy="128" r="2.2" fill="#E84333" strokeWidth="1" />
        </g>

        <path
          d="M 178,522 C 170,528 166,534 174,538 C 184,540 196,536 200,530 Z"
          fill="#9E1E14"
          strokeWidth="2.2"
        />
        <path
          d="M 234,522 C 242,528 246,534 238,538 C 228,540 216,536 212,530 Z"
          fill="#9E1E14"
          strokeWidth="2.2"
        />

        <path
          d="M 172,358 C 160,396 162,438 174,472 L 170,526 C 190,534 222,534 242,526 L 238,472 C 250,438 252,396 240,358 Z"
          fill={`url(#${id("sareeRed")})`}
          strokeWidth="2.5"
        />
        <path
          d="M 171,512 C 192,519 220,519 241,512 L 242,526 C 222,534 190,534 170,526 Z"
          fill={`url(#${id("goldGrad")})`}
          strokeWidth="2"
        />
        <path
          d="M 172,506 C 192,512 220,512 240,506"
          fill="none"
          stroke={`url(#${id("goldGrad")})`}
          strokeWidth="2.4"
        />

        <path d="M 168,418 C 188,406 212,392 240,372" fill="none" stroke="#8C1810" strokeWidth="1.9" />
        <path d="M 172,452 C 194,438 218,422 242,400" fill="none" stroke="#8C1810" strokeWidth="1.7" />
        <path
          d="M 200,446 L 194,524 M 212,442 L 214,526 M 224,444 L 230,524"
          fill="none"
          stroke="#8C1810"
          strokeWidth="1.6"
        />

        <g fill="#F8D264" stroke="none">
          <circle cx="186" cy="398" r="2.1" />
          <circle cx="200" cy="420" r="2.1" />
          <circle cx="184" cy="436" r="2.1" />
          <circle cx="226" cy="416" r="2.1" />
          <circle cx="188" cy="474" r="2.1" />
          <circle cx="228" cy="468" r="2.1" />
          <circle cx="208" cy="490" r="2.1" />
          <circle cx="186" cy="496" r="2.1" />
          <circle cx="230" cy="494" r="2.1" />
        </g>

        <path
          d="M 168,286 C 160,304 156,326 154,342 L 174,346 L 176,360 L 236,360 L 238,346 L 258,342 C 256,326 252,304 244,286 C 228,280 184,280 168,286 Z"
          fill={`url(#${id("sareeRed")})`}
          strokeWidth="2.5"
        />
        <path
          d="M 236,285 L 252,292 C 242,326 216,360 174,390 L 168,372 C 202,346 224,316 236,285 Z"
          fill={`url(#${id("sareeRed")})`}
          strokeWidth="2.2"
        />
        <path
          d="M 234,286 C 222,316 200,346 169,372 L 174,382 C 208,356 232,322 244,289 Z"
          fill={`url(#${id("goldGrad")})`}
          strokeWidth="1.6"
        />
        <path
          d="M 232,360 L 170,464 L 174,480 L 240,376 Z"
          fill={`url(#${id("goldGrad")})`}
          strokeWidth="1.6"
        />
        <path
          d="M 230,362 L 171,458 L 172,466 L 234,368 Z"
          fill={`url(#${id("sareeRed")})`}
          stroke="none"
        />

        <path
          d="M 174,356 C 194,362 218,362 238,356 L 238,364 C 218,370 194,370 174,364 Z"
          fill={`url(#${id("goldGrad")})`}
          strokeWidth="1.8"
        />

        <path
          d="M 195,266 L 195,286 C 201,291 211,291 217,286 L 217,266 Z"
          fill={`url(#${id("skinTone")})`}
          strokeWidth="2.2"
        />
        <path d="M 190,282 C 200,292 212,292 222,282" fill="none" stroke={`url(#${id("goldGrad")})`} strokeWidth="4.5" />
        <path d="M 190,282 C 200,292 212,292 222,282" fill="none" stroke="#5A332A" strokeWidth="1.2" />
        <path d="M 185,286 C 194,306 218,306 227,286" fill="none" stroke={`url(#${id("goldGrad")})`} strokeWidth="3.8" />
        <path d="M 185,286 C 194,306 218,306 227,286" fill="none" stroke="#5A332A" strokeWidth="1.2" />
        <circle cx="206" cy="302" r="4.8" fill={`url(#${id("goldGrad")})`} strokeWidth="1.5" />

        <g className="svg-bride-head">
          <ellipse cx="206" cy="222" rx="52" ry="54" fill={`url(#${id("hairBrown")})`} strokeWidth="2.5" />
          <ellipse cx="160" cy="232" rx="7" ry="10.5" fill={`url(#${id("skinTone")})`} strokeWidth="2.2" />
          <ellipse cx="252" cy="232" rx="7" ry="10.5" fill={`url(#${id("skinTone")})`} strokeWidth="2.2" />

          <g fill={`url(#${id("goldGrad")})`} strokeWidth="1.6">
            <circle cx="162" cy="243" r="3.4" />
            <path d="M 158,247 L 166,247 L 169,255 C 164,257 160,257 155,255 Z" />
            <circle cx="250" cy="243" r="3.4" />
            <path d="M 246,247 L 254,247 L 257,255 C 252,257 248,257 243,255 Z" />
          </g>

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
          <path
            d="M 162,214 C 174,198 190,190 206,188 C 222,190 238,198 250,214"
            fill="none"
            stroke={`url(#${id("goldGrad")})`}
            strokeWidth="2.1"
            strokeDasharray="1 3"
          />
          <line x1="206" y1="166" x2="206" y2="184" stroke={`url(#${id("goldGrad")})`} strokeWidth="2.3" />
          <circle cx="206" cy="190" r="6.4" fill={`url(#${id("goldGrad")})`} strokeWidth="1.6" />
          <circle cx="206" cy="190" r="2.4" fill="#E84333" stroke="none" />

          <ellipse cx="180" cy="242" rx="11" ry="6.5" fill={`url(#${id("blush")})`} stroke="none" />
          <ellipse cx="232" cy="242" rx="11" ry="6.5" fill={`url(#${id("blush")})`} stroke="none" />

          <path d="M 175,212 C 181,207 190,207 196,211" fill="none" stroke="#3B1E14" strokeWidth="3" />
          <path d="M 216,211 C 222,207 231,207 237,212" fill="none" stroke="#3B1E14" strokeWidth="3" />

          <circle cx="206" cy="207" r="3.4" fill="#D92B20" stroke="none" />
          <g fill="#FFFFFF" stroke="none" opacity="0.9">
            <circle cx="197" cy="205" r="1.3" />
            <circle cx="215" cy="205" r="1.3" />
            <circle cx="190" cy="203" r="1.1" />
            <circle cx="222" cy="203" r="1.1" />
          </g>

          <g className="svg-eye" data-origin="186 227">
            <ellipse cx="186" cy="227" rx="9.2" ry="10.2" fill="#FFFFFF" stroke="#4A271B" strokeWidth="1.8" />
            <ellipse cx="189" cy="227" rx="6.8" ry="8" fill="#3B1E14" stroke="none" />
            <circle cx="186" cy="223" r="2.7" fill="#FFFFFF" stroke="none" />
            <circle cx="192" cy="230" r="1.3" fill="#FFFFFF" stroke="none" />
            <path d="M 175,223 C 179,215 193,215 197,222" fill="none" stroke="#3B1E14" strokeWidth="2.6" />
          </g>
          <g className="svg-eye" data-origin="226 227">
            <ellipse cx="226" cy="227" rx="9.2" ry="10.2" fill="#FFFFFF" stroke="#4A271B" strokeWidth="1.8" />
            <ellipse cx="229" cy="227" rx="6.8" ry="8" fill="#3B1E14" stroke="none" />
            <circle cx="226" cy="223" r="2.7" fill="#FFFFFF" stroke="none" />
            <circle cx="232" cy="230" r="1.3" fill="#FFFFFF" stroke="none" />
            <path d="M 215,222 C 219,215 233,215 237,223" fill="none" stroke="#3B1E14" strokeWidth="2.6" />
          </g>

          <path d="M 204,238 C 206,240 208,240 209,238" fill="none" stroke="#9E634B" strokeWidth="1.8" />
          <path
            d="M 197,249 C 203,255 210,255 215,249 C 210,251 203,251 197,249 Z"
            fill="#D9453B"
            stroke="#7A2A22"
            strokeWidth="1.4"
          />

          <circle cx="214" cy="241" r="5" fill="none" stroke={`url(#${id("goldGrad")})`} strokeWidth="1.7" />
          <path d="M 219,243 C 228,248 238,244 246,235" fill="none" stroke={`url(#${id("goldGrad")})`} strokeWidth="1.4" />
        </g>

        <g className="svg-paan-arm-left">
          <use href={`#${id("paan-leaf")}`} transform="translate(174, 266) rotate(-24)" />
          <path
            d="M 157,336 C 142,326 142,306 154,284 L 166,288 C 158,304 160,318 171,326 Z"
            fill={`url(#${id("skinTone")})`}
            strokeWidth="2.3"
          />
          <g strokeWidth="1.3">
            <rect
              x="148"
              y="290"
              width="15"
              height="14"
              rx="3"
              fill={`url(#${id("goldGrad")})`}
              transform="rotate(24, 155, 297)"
            />
            <line x1="150" y1="293" x2="162" y2="299" stroke="#C62828" strokeWidth="2.2" />
            <line x1="148" y1="297" x2="160" y2="303" stroke="#FFFFFF" strokeWidth="1.8" />
          </g>
          <ellipse cx="163" cy="283" rx="8.5" ry="7" fill={`url(#${id("skinTone")})`} strokeWidth="2.1" />
        </g>

        <g className="svg-paan-arm-right">
          <use href={`#${id("paan-leaf")}`} transform="translate(238, 266) rotate(24)" />
          <path
            d="M 255,336 C 270,326 270,306 258,284 L 246,288 C 254,304 252,318 241,326 Z"
            fill={`url(#${id("skinTone")})`}
            strokeWidth="2.3"
          />
          <g strokeWidth="1.3">
            <rect
              x="249"
              y="290"
              width="15"
              height="14"
              rx="3"
              fill={`url(#${id("goldGrad")})`}
              transform="rotate(-24, 256, 297)"
            />
            <line x1="262" y1="293" x2="250" y2="299" stroke="#C62828" strokeWidth="2.2" />
            <line x1="264" y1="297" x2="252" y2="303" stroke="#FFFFFF" strokeWidth="1.8" />
          </g>
          <ellipse cx="249" cy="283" rx="8.5" ry="7" fill={`url(#${id("skinTone")})`} strokeWidth="2.1" />
        </g>

        {/* Stationary gold blouse cuffs overlapping the elbows seamlessly */}
        <path d="M 155,322 L 176,328 L 174,340 L 153,334 Z" fill={`url(#${id("goldGrad")})`} strokeWidth="1.8" />
        <path d="M 257,322 L 236,328 L 238,340 L 259,334 Z" fill={`url(#${id("goldGrad")})`} strokeWidth="1.8" />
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
        <line x1="391" y1="462" x2="391" y2="520" stroke={`url(#${id("goldGrad")})`} strokeWidth="2.2" />
        <line x1="405" y1="462" x2="405" y2="520" stroke={`url(#${id("goldGrad")})`} strokeWidth="2.2" />

        <path
          d="M 352,276 C 348,332 342,402 338,456 C 372,466 424,466 458,456 C 454,402 448,332 444,276 C 422,266 374,266 352,276 Z"
          fill={`url(#${id("creamCloth")})`}
          strokeWidth="2.6"
        />
        <path
          d="M 339,448 C 372,458 424,458 457,448"
          fill="none"
          stroke={`url(#${id("goldGrad")})`}
          strokeWidth="3.2"
        />

        <path
          d="M 350,274 L 372,270 L 382,444 L 354,444 Z"
          fill={`url(#${id("creamCloth")})`}
          strokeWidth="2.2"
        />
        <path d="M 357,274 L 365,443 M 367,272 L 375,443" fill="none" stroke="#D5C2AA" strokeWidth="1.3" />
        <path
          d="M 355,434 L 381,434 M 355,440 L 381,440"
          fill="none"
          stroke={`url(#${id("goldGrad")})`}
          strokeWidth="2.6"
        />

        <path
          d="M 382,260 L 382,276 L 398,282 L 414,276 L 414,260 Z"
          fill={`url(#${id("creamCloth")})`}
          strokeWidth="2.2"
        />
        <line x1="398" y1="282" x2="398" y2="332" stroke="#7A5A46" strokeWidth="1.8" />

        <g className="svg-garland">
          <path
            d="M 380,272 C 372,314 374,370 386,404 C 392,416 404,416 410,404 C 422,370 424,314 416,272"
            fill="none"
            stroke="#5A332A"
            strokeWidth="14"
          />
          <path
            d="M 380,272 C 372,314 374,370 386,404 C 392,416 404,416 410,404 C 422,370 424,314 416,272"
            fill="none"
            stroke="#FFFDF8"
            strokeWidth="10"
            strokeDasharray="6 4"
          />
          <path
            d="M 380,272 C 372,314 374,370 386,404 C 392,416 404,416 410,404 C 422,370 424,314 416,272"
            fill="none"
            stroke="#F4EBDD"
            strokeWidth="6.5"
          />
          <circle cx="376" cy="286" r="5.8" fill="#D93B2E" strokeWidth="1.6" />
          <circle cx="420" cy="286" r="5.8" fill="#D93B2E" strokeWidth="1.6" />
          <circle cx="378" cy="354" r="5.2" fill="#D93B2E" strokeWidth="1.6" />
          <circle cx="418" cy="354" r="5.2" fill="#D93B2E" strokeWidth="1.6" />
          <circle cx="393" cy="418" r="5.4" fill="#D93B2E" strokeWidth="1.6" />
          <circle cx="403" cy="418" r="5.4" fill="#D93B2E" strokeWidth="1.6" />
        </g>

        <g className="svg-groom-hands">
          <path
            d="M 352,278 C 336,300 328,332 330,348 C 332,360 346,362 362,358 L 390,348 L 390,330 L 354,334 C 356,320 360,304 364,292"
            fill={`url(#${id("creamCloth")})`}
            strokeWidth="2.5"
          />
          <line x1="384" y1="331" x2="384" y2="349" stroke={`url(#${id("goldGrad")})`} strokeWidth="3.2" />

          <path
            d="M 444,278 C 460,300 468,332 466,348 C 464,360 450,362 434,358 L 406,348 L 406,330 L 442,334 C 440,320 436,304 432,292"
            fill={`url(#${id("creamCloth")})`}
            strokeWidth="2.5"
          />
          <line x1="412" y1="331" x2="412" y2="349" stroke={`url(#${id("goldGrad")})`} strokeWidth="3.2" />

          <path
            d="M 398,296 C 391,303 388,324 389,342 C 392,347 396,347 398,342 Z"
            fill={`url(#${id("skinTone")})`}
            strokeWidth="2.2"
          />
          <path
            d="M 398,296 C 405,303 408,324 407,342 C 404,347 400,347 398,342 Z"
            fill={`url(#${id("skinTone")})`}
            strokeWidth="2.2"
          />
        </g>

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
            d="M 344,172 C 343,188 346,200 350,204 C 353,192 356,182 360,176 C 370,168 382,172 396,172 C 412,172 426,166 436,176 C 440,182 443,192 446,204 C 450,200 453,188 452,172 Z"
            fill={`url(#${id("hairBrown")})`}
            strokeWidth="2.2"
          />

          <ellipse cx="364" cy="222" rx="11" ry="6.5" fill={`url(#${id("blush")})`} stroke="none" />
          <ellipse cx="428" cy="222" rx="11" ry="6.5" fill={`url(#${id("blush")})`} stroke="none" />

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
          <path d="M 384,234 C 391,241 401,241 408,234" fill="none" stroke="#6E4434" strokeWidth="2.2" />

          <g>
            <path d="M 342,178 L 336,276" fill="none" stroke="#5A332A" strokeWidth="4.4" />
            <path d="M 342,178 L 336,276" fill="none" stroke="#F7EFE2" strokeWidth="2.1" />
            <circle cx="336" cy="278" r="3.5" fill={`url(#${id("goldGrad")})`} strokeWidth="1.5" />

            <path d="M 454,178 L 460,276" fill="none" stroke="#5A332A" strokeWidth="4.4" />
            <path d="M 454,178 L 460,276" fill="none" stroke="#F7EFE2" strokeWidth="2.1" />
            <circle cx="460" cy="278" r="3.5" fill={`url(#${id("goldGrad")})`} strokeWidth="1.5" />
          </g>

          <g className="svg-groom-topor">
            <path
              d="M 398,32 C 388,44 379,58 374,72 C 390,68 406,68 422,72 C 417,58 408,44 398,32 Z"
              fill={`url(#${id("toporGrad")})`}
              strokeWidth="2.4"
            />
            <path
              d="M 374,72 C 368,84 364,96 362,108 C 386,101 410,101 434,108 C 432,96 428,84 422,72 C 406,67 390,67 374,72 Z"
              fill={`url(#${id("toporGrad")})`}
              strokeWidth="2.4"
            />
            <path
              d="M 362,108 C 355,122 349,136 345,152 C 380,141 416,141 451,152 C 447,136 441,122 434,108 C 410,100 386,100 362,108 Z"
              fill={`url(#${id("toporGrad")})`}
              strokeWidth="2.5"
            />
            <path
              d="M 345,152 C 342,160 339,168 337,177 C 374,159 422,159 459,177 C 457,168 454,160 451,152 C 416,140 380,140 345,152 Z"
              fill={`url(#${id("toporGrad")})`}
              strokeWidth="2.5"
            />
            <path
              d="M 337,177 C 374,159 422,159 459,177 L 458,183 C 422,165 374,165 338,183 Z"
              fill="#EFE4D2"
              strokeWidth="2.2"
            />
          </g>
        </g>
      </g>

      <g className="svg-accents">
        <g className="svg-heart-accent">
          <path
            d="M 298,176 C 292,167 280,169 280,179 C 280,188 292,195 298,201 C 304,195 316,188 316,179 C 316,169 304,167 298,176 Z"
            fill="#E84E43"
            stroke="#5A332A"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <ellipse cx="289" cy="177" rx="2.4" ry="1.5" fill="#FFFFFF" opacity="0.55" transform="rotate(-30, 289, 177)" />
        </g>

        <use className="svg-sparkle" href={`#${id("sparkle")}`} transform="translate(274, 214) scale(0.75)" />
        <use className="svg-sparkle" href={`#${id("sparkle")}`} transform="translate(318, 224) scale(0.55)" />
        <use className="svg-sparkle" href={`#${id("sparkle")}`} transform="translate(298, 146) scale(0.6)" />
        <use className="svg-sparkle" href={`#${id("sparkle")}`} transform="translate(132, 186) scale(0.6)" />
        <use className="svg-sparkle" href={`#${id("sparkle")}`} transform="translate(476, 200) scale(0.65)" />
      </g>
    </svg>
  );
}
