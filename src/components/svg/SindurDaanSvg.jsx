import { useId } from "react";

export default function SindurDaanSvg({ className = "", ...props }) {
  const uid = useId().replace(/:/g, "");
  const id = (name) => `${uid}-${name}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 600 560"
      className={`bengali-svg sindur-daan-svg ${className}`}
      role="img"
      aria-label="Sindur Daan ceremony illustration showing groom applying vermilion"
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

        <linearGradient id={id("sindoorRed")} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF3B2F" />
          <stop offset="100%" stopColor="#C91810" />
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
      </defs>

      <g className="svg-bride" stroke="#5A332A" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M 146,215 C 132,288 118,378 110,430 C 126,448 156,458 178,462 L 244,462 C 262,458 282,448 292,430 C 284,378 270,288 260,215 C 254,174 232,162 204,162 C 176,162 152,174 146,215 Z"
          fill={`url(#${id("veilRed")})`}
          strokeWidth="2.6"
        />
        <path
          d="M 154,222 C 144,288 132,370 126,422 C 150,436 254,436 276,422 C 270,370 258,288 250,222 Z"
          fill="#8C1810"
          opacity="0.32"
          stroke="none"
        />
        <path
          d="M 114,424 C 124,372 138,284 150,215 C 155,178 178,167 204,167 C 230,167 251,178 256,215 C 266,284 278,372 288,424"
          fill="none"
          stroke={`url(#${id("goldGrad")})`}
          strokeWidth="5.2"
        />
        <path
          d="M 114,424 C 124,372 138,284 150,215 C 155,178 178,167 204,167 C 230,167 251,178 256,215 C 266,284 278,372 288,424"
          fill="none"
          stroke="#5A332A"
          strokeWidth="1.3"
        />

        <g className="svg-bride-mukut" transform="translate(-14, 18) rotate(-4, 218, 150)">
          <path
            d="M 186,152 C 188,139 196,133 202,138 C 204,127 210,121 214,127 C 216,115 220,109 220,109 C 220,109 224,115 226,127 C 230,121 236,127 238,138 C 244,133 252,139 254,152 C 238,145 202,145 186,152 Z"
            fill={`url(#${id("toporGrad")})`}
            strokeWidth="2.2"
          />
          <path
            d="M 214,145 C 214,131 217,123 220,119 C 223,123 226,131 226,145"
            fill="none"
            strokeWidth="1.5"
          />
          <path d="M 203,146 C 204,137 208,131 211,135" fill="none" strokeWidth="1.3" />
          <path d="M 237,146 C 236,137 232,131 229,135" fill="none" strokeWidth="1.3" />
          <circle cx="220" cy="129" r="2.2" fill="#E84333" strokeWidth="1" />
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
          d="M 172,364 C 160,400 162,442 174,474 L 170,526 C 190,534 222,534 242,526 L 238,474 C 250,442 252,400 240,364 Z"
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

        <path d="M 168,422 C 188,410 212,396 240,376" fill="none" stroke="#8C1810" strokeWidth="1.9" />
        <path d="M 172,456 C 194,442 218,426 242,404" fill="none" stroke="#8C1810" strokeWidth="1.7" />
        <path
          d="M 200,450 L 194,524 M 212,446 L 214,526 M 224,448 L 230,524"
          fill="none"
          stroke="#8C1810"
          strokeWidth="1.6"
        />

        <g fill="#F8D264" stroke="none">
          <circle cx="186" cy="402" r="2.1" />
          <circle cx="200" cy="424" r="2.1" />
          <circle cx="184" cy="440" r="2.1" />
          <circle cx="226" cy="420" r="2.1" />
          <circle cx="188" cy="476" r="2.1" />
          <circle cx="228" cy="470" r="2.1" />
          <circle cx="208" cy="492" r="2.1" />
          <circle cx="186" cy="496" r="2.1" />
          <circle cx="230" cy="494" r="2.1" />
        </g>

        <path
          d="M 168,294 C 160,312 156,334 154,350 L 174,354 L 176,366 L 236,366 L 238,354 L 258,350 C 256,334 252,312 244,294 C 228,288 184,288 168,294 Z"
          fill={`url(#${id("sareeRed")})`}
          strokeWidth="2.5"
        />
        <path d="M 155,332 L 176,338 L 174,350 L 153,344 Z" fill={`url(#${id("goldGrad")})`} strokeWidth="1.8" />
        <path d="M 257,332 L 236,338 L 238,350 L 259,344 Z" fill={`url(#${id("goldGrad")})`} strokeWidth="1.8" />

        <path
          d="M 236,293 L 252,300 C 242,334 216,368 174,398 L 168,380 C 202,354 224,324 236,293 Z"
          fill={`url(#${id("sareeRed")})`}
          strokeWidth="2.2"
        />
        <path
          d="M 234,294 C 222,324 200,354 169,380 L 174,390 C 208,364 232,330 244,297 Z"
          fill={`url(#${id("goldGrad")})`}
          strokeWidth="1.6"
        />
        <path
          d="M 232,366 L 170,468 L 174,484 L 240,382 Z"
          fill={`url(#${id("goldGrad")})`}
          strokeWidth="1.6"
        />
        <path
          d="M 230,368 L 171,462 L 172,470 L 234,374 Z"
          fill={`url(#${id("sareeRed")})`}
          stroke="none"
        />

        <path
          d="M 174,362 C 194,368 218,368 238,362 L 238,370 C 218,376 194,376 174,370 Z"
          fill={`url(#${id("goldGrad")})`}
          strokeWidth="1.8"
        />

        <path
          d="M 195,274 L 195,294 C 201,299 211,299 217,294 L 217,274 Z"
          fill={`url(#${id("skinTone")})`}
          strokeWidth="2.2"
        />
        <path d="M 190,290 C 200,300 212,300 222,290" fill="none" stroke={`url(#${id("goldGrad")})`} strokeWidth="4.5" />
        <path d="M 190,290 C 200,300 212,300 222,290" fill="none" stroke="#5A332A" strokeWidth="1.2" />
        <path d="M 185,294 C 194,314 218,314 227,294" fill="none" stroke={`url(#${id("goldGrad")})`} strokeWidth="3.8" />
        <path d="M 185,294 C 194,314 218,314 227,294" fill="none" stroke="#5A332A" strokeWidth="1.2" />
        <circle cx="206" cy="310" r="4.8" fill={`url(#${id("goldGrad")})`} strokeWidth="1.5" />

        <g className="svg-bride-hands">
          <path
            d="M 159,338 C 148,358 156,374 176,374 L 204,370 L 204,356 L 174,356 Z"
            fill={`url(#${id("skinTone")})`}
            strokeWidth="2.3"
          />
          <path
            d="M 253,338 C 264,358 256,374 236,374 L 208,370 L 208,356 L 238,356 Z"
            fill={`url(#${id("skinTone")})`}
            strokeWidth="2.3"
          />

          <g strokeWidth="1.4">
            <rect
              x="180"
              y="355"
              width="14"
              height="16"
              rx="3"
              fill={`url(#${id("goldGrad")})`}
              transform="rotate(-6, 187, 363)"
            />
            <line x1="185" y1="355" x2="186" y2="371" stroke="#C62828" strokeWidth="2.4" />
            <line x1="190" y1="355" x2="191" y2="371" stroke="#FFFFFF" strokeWidth="2" />

            <rect
              x="218"
              y="355"
              width="14"
              height="16"
              rx="3"
              fill={`url(#${id("goldGrad")})`}
              transform="rotate(6, 225, 363)"
            />
            <line x1="227" y1="355" x2="226" y2="371" stroke="#C62828" strokeWidth="2.4" />
            <line x1="222" y1="355" x2="221" y2="371" stroke="#FFFFFF" strokeWidth="2" />
          </g>

          <ellipse cx="206" cy="364" rx="13" ry="9" fill={`url(#${id("skinTone")})`} strokeWidth="2.1" />
          <path d="M 200,364 C 204,361 208,361 212,364" fill="none" stroke="#9E634B" strokeWidth="1.5" />
        </g>

        {/* Gold sleeve cuffs drawn over the upper arms */}
        <path d="M 155,332 L 176,338 L 174,350 L 153,344 Z" fill={`url(#${id("goldGrad")})`} strokeWidth="1.8" />
        <path d="M 257,332 L 236,338 L 238,350 L 259,344 Z" fill={`url(#${id("goldGrad")})`} strokeWidth="1.8" />

        <g className="svg-bride-head">
          <ellipse cx="206" cy="232" rx="52" ry="54" fill={`url(#${id("hairBrown")})`} strokeWidth="2.5" />

          <ellipse cx="160" cy="242" rx="7" ry="10.5" fill={`url(#${id("skinTone")})`} strokeWidth="2.2" />
          <ellipse cx="252" cy="242" rx="7" ry="10.5" fill={`url(#${id("skinTone")})`} strokeWidth="2.2" />
          <g fill={`url(#${id("goldGrad")})`} strokeWidth="1.6">
            <circle cx="162" cy="253" r="3.4" />
            <path d="M 158,257 L 166,257 L 169,265 C 164,267 160,267 155,265 Z" />
            <circle cx="250" cy="253" r="3.4" />
            <path d="M 246,257 L 254,257 L 257,265 C 252,267 248,267 243,265 Z" />
          </g>

          <path
            d="M 162,228 C 162,194 250,194 250,228 C 250,264 230,282 206,282 C 182,282 162,264 162,228 Z"
            fill={`url(#${id("skinTone")})`}
            strokeWidth="2.5"
          />
          <path
            d="M 159,234 C 160,192 182,176 208,176 C 234,176 252,192 253,234 C 242,218 228,206 212,198 C 194,206 172,218 159,234 Z"
            fill={`url(#${id("hairBrown")})`}
            strokeWidth="2.3"
          />
          <path
            d="M 163,224 C 175,208 192,200 210,198 C 226,200 240,208 249,224"
            fill="none"
            stroke={`url(#${id("goldGrad")})`}
            strokeWidth="2.1"
            strokeDasharray="1 3"
          />

          <g className="svg-sindoor-mark">
            <path
              d="M 209,180 C 211,188 212,195 212,203"
              fill="none"
              stroke={`url(#${id("sindoorRed")})`}
              strokeWidth="5.2"
              strokeLinecap="round"
            />
            <ellipse cx="212" cy="199" rx="5.2" ry="3.2" fill={`url(#${id("sindoorRed")})`} stroke="none" />
          </g>

          <ellipse cx="180" cy="252" rx="12" ry="7" fill={`url(#${id("blush")})`} stroke="none" />
          <ellipse cx="236" cy="252" rx="12" ry="7" fill={`url(#${id("blush")})`} stroke="none" />

          <path d="M 176,223 C 182,218 191,218 197,222" fill="none" stroke="#3B1E14" strokeWidth="3" />
          <path d="M 220,222 C 226,218 235,218 241,223" fill="none" stroke="#3B1E14" strokeWidth="3" />

          <circle cx="211" cy="217" r="3.4" fill="#D92B20" stroke="none" />
          <g fill="#FFFFFF" stroke="none" opacity="0.9">
            <circle cx="202" cy="215" r="1.3" />
            <circle cx="220" cy="215" r="1.3" />
            <circle cx="195" cy="213" r="1.1" />
            <circle cx="227" cy="213" r="1.1" />
          </g>

          <path d="M 178,238 C 183,244 192,244 197,238" fill="none" stroke="#3B1E14" strokeWidth="2.8" />
          <path d="M 178,239 L 174,241 M 197,239 L 200,240" fill="none" stroke="#3B1E14" strokeWidth="1.8" />
          <path d="M 221,238 C 226,244 235,244 240,238" fill="none" stroke="#3B1E14" strokeWidth="2.8" />
          <path d="M 221,239 L 218,240 M 240,239 L 244,241" fill="none" stroke="#3B1E14" strokeWidth="1.8" />

          <path d="M 209,248 C 211,250 213,250 214,248" fill="none" stroke="#9E634B" strokeWidth="1.8" />
          <path
            d="M 201,259 C 207,265 215,265 221,259 C 215,261 207,261 201,259 Z"
            fill="#D9453B"
            stroke="#7A2A22"
            strokeWidth="1.4"
          />

          <circle cx="219" cy="251" r="5.2" fill="none" stroke={`url(#${id("goldGrad")})`} strokeWidth="1.8" />
          <path d="M 224,253 C 234,258 244,254 251,245" fill="none" stroke={`url(#${id("goldGrad")})`} strokeWidth="1.4" />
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
          d="M 422,272 L 444,276 L 452,444 L 424,444 Z"
          fill={`url(#${id("creamCloth")})`}
          strokeWidth="2.2"
        />
        <path d="M 429,274 L 435,443 M 438,275 L 444,443" fill="none" stroke="#D5C2AA" strokeWidth="1.3" />
        <path
          d="M 425,434 L 451,434 M 425,440 L 451,440"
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

        <g className="svg-kouto-arm">
          <path
            d="M 439,274 C 460,298 470,334 464,352 C 458,364 440,366 420,360 L 386,352 L 388,334 L 434,338 C 436,322 434,306 430,294 A 10,10 0 0 1 439,274 Z"
            fill={`url(#${id("creamCloth")})`}
            stroke="none"
          />
          <path
            d="M 442,278 C 462,302 470,334 464,352 C 458,364 440,366 420,360 L 386,352 L 388,334 L 434,338 C 436,322 434,306 430,294"
            fill="none"
            stroke="#5A332A"
            strokeWidth="2.5"
          />
          <line x1="394" y1="335" x2="392" y2="352" stroke={`url(#${id("goldGrad")})`} strokeWidth="3.2" />
          <ellipse cx="376" cy="346" rx="13" ry="9" fill={`url(#${id("skinTone")})`} strokeWidth="2.2" />
          <g className="svg-sindur-kouto" transform="translate(373, 336)">
            <path
              d="M -13,-4 C -9,-15 9,-15 13,-4 Z"
              fill={`url(#${id("sindoorRed")})`}
              stroke="#7A221B"
              strokeWidth="1.6"
            />
            <path
              d="M -16,-4 C -16,8 -9,13 0,13 C 9,13 16,8 16,-4 Z"
              fill={`url(#${id("goldGrad")})`}
              stroke="#5A332A"
              strokeWidth="2"
            />
            <ellipse cx="0" cy="-4" rx="16" ry="3.8" fill={`url(#${id("goldGrad")})`} stroke="#5A332A" strokeWidth="1.6" />
            <path d="M -8,13 L 8,13 L 10,17 L -10,17 Z" fill={`url(#${id("goldGrad")})`} stroke="#5A332A" strokeWidth="1.6" />
          </g>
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
            <ellipse cx="371" cy="208" rx="7" ry="8.2" fill="#3B1E14" stroke="none" />
            <circle cx="368" cy="204" r="2.7" fill="#FFFFFF" stroke="none" />
            <circle cx="374" cy="211" r="1.3" fill="#FFFFFF" stroke="none" />
          </g>
          <g className="svg-eye" data-origin="419 208">
            <ellipse cx="419" cy="208" rx="9.5" ry="10.5" fill="#FFFFFF" stroke="#4A271B" strokeWidth="1.8" />
            <ellipse cx="417" cy="208" rx="7" ry="8.2" fill="#3B1E14" stroke="none" />
            <circle cx="414" cy="204" r="2.7" fill="#FFFFFF" stroke="none" />
            <circle cx="420" cy="211" r="1.3" fill="#FFFFFF" stroke="none" />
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

        <g className="svg-sindur-arm">
          <path
            d="M 358,292 C 324,284 294,258 264,226 L 250,210 L 263,196 L 284,214 C 310,238 334,268 358,274 A 9.5,9.5 0 0 1 358,292 Z"
            fill={`url(#${id("creamCloth")})`}
            stroke="none"
          />
          <path
            d="M 353,291 C 324,284 294,258 264,226 L 250,210 L 263,196 L 284,214 C 310,238 334,268 356,274"
            fill="none"
            stroke="#5A332A"
            strokeWidth="2.5"
          />
          <path d="M 253,212 L 266,198" fill="none" stroke={`url(#${id("goldGrad")})`} strokeWidth="4.2" />
          <path
            d="M 254,204 C 246,196 236,194 226,196 C 221,197 217,199 216,202 C 218,205 224,205 230,204 C 226,207 228,212 234,212 C 242,213 250,212 256,208 Z"
            fill={`url(#${id("skinTone")})`}
            strokeWidth="2.1"
          />
          <circle cx="216" cy="200" r="3.4" fill={`url(#${id("sindoorRed")})`} stroke="#8A1C14" strokeWidth="1" />
        </g>
      </g>

      <g className="svg-accents">
        <g className="svg-heart-accent">
          <path
            d="M 294,148 C 288,139 275,141 275,151 C 275,160 288,167 294,173 C 300,167 313,160 313,151 C 313,141 300,139 294,148 Z"
            fill="#E84E43"
            stroke="#5A332A"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <ellipse cx="284" cy="149" rx="2.6" ry="1.6" fill="#FFFFFF" opacity="0.55" transform="rotate(-30, 284, 149)" />
        </g>

        <use className="svg-sparkle" href={`#${id("sparkle")}`} transform="translate(212, 162) scale(0.75)" />
        <use className="svg-sparkle" href={`#${id("sparkle")}`} transform="translate(262, 128) scale(0.55)" />
        <use className="svg-sparkle" href={`#${id("sparkle")}`} transform="translate(324, 134) scale(0.65)" />
        <use className="svg-sparkle" href={`#${id("sparkle")}`} transform="translate(132, 186) scale(0.6)" />
        <use className="svg-sparkle" href={`#${id("sparkle")}`} transform="translate(476, 210) scale(0.65)" />
      </g>
    </svg>
  );
}
