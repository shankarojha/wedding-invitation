import { useId } from "react";

export default function MaalaBodolSvg({ className = "", ...props }) {
  const uid = useId().replace(/:/g, "");
  const id = (name) => `${uid}-${name}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 600 560"
      className={`bengali-svg maala-bodol-svg ${className}`}
      role="img"
      aria-label="Maala Bodol ceremony illustration showing exchange of floral garlands"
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
          d="M 128,205 C 116,278 100,372 92,424 C 106,442 132,454 154,458 L 218,458 C 238,454 262,442 274,424 C 266,372 250,278 240,205 C 236,164 212,152 184,152 C 156,152 132,164 128,205 Z"
          fill={`url(#${id("veilRed")})`}
          strokeWidth="2.6"
        />
        <path
          d="M 136,212 C 128,278 116,364 110,418 C 132,432 236,432 258,418 C 252,364 240,278 232,212 Z"
          fill="#8C1810"
          opacity="0.34"
          stroke="none"
        />
        <path
          d="M 96,419 C 106,366 120,274 132,205 C 136,168 158,157 184,157 C 210,157 232,168 236,205 C 246,274 260,366 270,419"
          fill="none"
          stroke={`url(#${id("goldGrad")})`}
          strokeWidth="5.2"
        />
        <path
          d="M 96,419 C 106,366 120,274 132,205 C 136,168 158,157 184,157 C 210,157 232,168 236,205 C 246,274 260,366 270,419"
          fill="none"
          stroke="#5A332A"
          strokeWidth="1.3"
        />

        <g transform="translate(-36, 8)">
          <path
            d="M 186,151 C 188,138 196,132 202,137 C 204,126 210,120 214,126 C 216,114 220,108 220,108 C 220,108 224,114 226,126 C 230,120 236,126 238,137 C 244,132 252,138 254,151 C 238,144 202,144 186,151 Z"
            fill={`url(#${id("toporGrad")})`}
            strokeWidth="2.2"
          />
          <path d="M 214,144 C 214,130 217,122 220,118 C 223,122 226,130 226,144" fill="none" strokeWidth="1.5" />
          <path d="M 203,145 C 204,136 208,130 211,134" fill="none" strokeWidth="1.3" />
          <path d="M 237,145 C 236,136 232,130 229,134" fill="none" strokeWidth="1.3" />
          <circle cx="220" cy="128" r="2.2" fill="#E84333" strokeWidth="1" />
        </g>

        <path
          d="M 156,522 C 148,528 144,534 152,538 C 162,540 174,536 178,530 Z"
          fill="#9E1E14"
          strokeWidth="2.2"
        />
        <path
          d="M 212,522 C 220,528 224,534 216,538 C 206,540 194,536 190,530 Z"
          fill="#9E1E14"
          strokeWidth="2.2"
        />

        <path
          d="M 150,358 C 138,396 140,438 152,472 L 148,526 C 168,534 200,534 220,526 L 216,472 C 228,438 230,396 218,358 Z"
          fill={`url(#${id("sareeRed")})`}
          strokeWidth="2.5"
        />
        <path
          d="M 149,512 C 170,519 198,519 219,512 L 220,526 C 200,534 168,534 148,526 Z"
          fill={`url(#${id("goldGrad")})`}
          strokeWidth="2"
        />
        <path d="M 150,506 C 170,512 198,512 218,506" fill="none" stroke={`url(#${id("goldGrad")})`} strokeWidth="2.4" />

        <path d="M 146,418 C 166,406 190,392 218,372" fill="none" stroke="#8C1810" strokeWidth="1.9" />
        <path d="M 150,452 C 172,438 196,422 220,400" fill="none" stroke="#8C1810" strokeWidth="1.7" />
        <path
          d="M 178,446 L 172,524 M 190,442 L 192,526 M 202,444 L 208,524"
          fill="none"
          stroke="#8C1810"
          strokeWidth="1.6"
        />

        <g fill="#F8D264" stroke="none">
          <circle cx="164" cy="398" r="2.1" />
          <circle cx="178" cy="420" r="2.1" />
          <circle cx="162" cy="436" r="2.1" />
          <circle cx="204" cy="416" r="2.1" />
          <circle cx="166" cy="474" r="2.1" />
          <circle cx="206" cy="468" r="2.1" />
          <circle cx="186" cy="490" r="2.1" />
          <circle cx="164" cy="496" r="2.1" />
          <circle cx="208" cy="494" r="2.1" />
        </g>

        <path
          d="M 148,286 C 144,306 146,334 152,360 L 216,360 C 222,334 224,306 220,286 C 204,280 164,280 148,286 Z"
          fill={`url(#${id("sareeRed")})`}
          strokeWidth="2.5"
        />
        <path
          d="M 212,285 L 224,292 C 216,326 192,360 152,390 L 146,372 C 178,346 200,316 212,285 Z"
          fill={`url(#${id("sareeRed")})`}
          strokeWidth="2.2"
        />
        <path
          d="M 210,286 C 198,316 176,346 147,372 L 152,382 C 184,356 208,322 220,289 Z"
          fill={`url(#${id("goldGrad")})`}
          strokeWidth="1.6"
        />
        <path d="M 210,360 L 148,464 L 152,480 L 218,376 Z" fill={`url(#${id("goldGrad")})`} strokeWidth="1.6" />
        <path d="M 208,362 L 149,458 L 150,466 L 212,368 Z" fill={`url(#${id("sareeRed")})`} stroke="none" />

        <path
          d="M 152,356 C 172,362 196,362 216,356 L 216,364 C 196,370 172,370 152,364 Z"
          fill={`url(#${id("goldGrad")})`}
          strokeWidth="1.8"
        />

        <path
          d="M 173,266 L 173,286 C 179,291 189,291 195,286 L 195,266 Z"
          fill={`url(#${id("skinTone")})`}
          strokeWidth="2.2"
        />
        <path d="M 168,282 C 178,292 190,292 200,282" fill="none" stroke={`url(#${id("goldGrad")})`} strokeWidth="4.5" />
        <path d="M 168,282 C 178,292 190,292 200,282" fill="none" stroke="#5A332A" strokeWidth="1.2" />
        <path d="M 163,286 C 172,306 196,306 205,286" fill="none" stroke={`url(#${id("goldGrad")})`} strokeWidth="3.8" />
        <path d="M 163,286 C 172,306 196,306 205,286" fill="none" stroke="#5A332A" strokeWidth="1.2" />
        <circle cx="184" cy="302" r="4.8" fill={`url(#${id("goldGrad")})`} strokeWidth="1.5" />

        <g className="svg-bride-head">
          <ellipse cx="184" cy="222" rx="52" ry="54" fill={`url(#${id("hairBrown")})`} strokeWidth="2.5" />
          <ellipse cx="138" cy="232" rx="7" ry="10.5" fill={`url(#${id("skinTone")})`} strokeWidth="2.2" />
          <ellipse cx="230" cy="232" rx="7" ry="10.5" fill={`url(#${id("skinTone")})`} strokeWidth="2.2" />

          <g fill={`url(#${id("goldGrad")})`} strokeWidth="1.6">
            <circle cx="140" cy="243" r="3.4" />
            <path d="M 136,247 L 144,247 L 147,255 C 142,257 138,257 133,255 Z" />
            <circle cx="228" cy="243" r="3.4" />
            <path d="M 224,247 L 232,247 L 235,255 C 230,257 226,257 221,255 Z" />
          </g>

          <path
            d="M 140,218 C 140,184 228,184 228,218 C 228,254 208,272 184,272 C 160,272 140,254 140,218 Z"
            fill={`url(#${id("skinTone")})`}
            strokeWidth="2.5"
          />
          <path
            d="M 137,224 C 138,182 160,166 184,166 C 208,166 230,182 231,224 C 218,208 202,196 184,190 C 166,196 150,208 137,224 Z"
            fill={`url(#${id("hairBrown")})`}
            strokeWidth="2.3"
          />
          <path
            d="M 140,214 C 152,198 168,190 184,188 C 200,190 216,198 228,214"
            fill="none"
            stroke={`url(#${id("goldGrad")})`}
            strokeWidth="2.1"
            strokeDasharray="1 3"
          />
          <line x1="184" y1="166" x2="184" y2="184" stroke={`url(#${id("goldGrad")})`} strokeWidth="2.3" />
          <circle cx="184" cy="190" r="6.4" fill={`url(#${id("goldGrad")})`} strokeWidth="1.6" />
          <circle cx="184" cy="190" r="2.4" fill="#E84333" stroke="none" />

          <ellipse cx="158" cy="242" rx="11" ry="6.5" fill={`url(#${id("blush")})`} stroke="none" />
          <ellipse cx="210" cy="242" rx="11" ry="6.5" fill={`url(#${id("blush")})`} stroke="none" />

          <path d="M 153,212 C 159,207 168,207 174,211" fill="none" stroke="#3B1E14" strokeWidth="3" />
          <path d="M 194,211 C 200,207 209,207 215,212" fill="none" stroke="#3B1E14" strokeWidth="3" />
          <circle cx="184" cy="207" r="3.4" fill="#D92B20" stroke="none" />
          <g fill="#FFFFFF" stroke="none" opacity="0.9">
            <circle cx="175" cy="205" r="1.3" />
            <circle cx="193" cy="205" r="1.3" />
            <circle cx="168" cy="203" r="1.1" />
            <circle cx="200" cy="203" r="1.1" />
          </g>

          <g className="svg-eye" data-origin="164 227">
            <ellipse cx="164" cy="227" rx="9.2" ry="10.2" fill="#FFFFFF" stroke="#4A271B" strokeWidth="1.8" />
            <ellipse cx="167" cy="227" rx="6.8" ry="8" fill="#3B1E14" stroke="none" />
            <circle cx="164" cy="223" r="2.7" fill="#FFFFFF" stroke="none" />
            <circle cx="170" cy="230" r="1.3" fill="#FFFFFF" stroke="none" />
            <path d="M 153,223 C 157,215 171,215 175,222" fill="none" stroke="#3B1E14" strokeWidth="2.6" />
          </g>
          <g className="svg-eye" data-origin="204 227">
            <ellipse cx="204" cy="227" rx="9.2" ry="10.2" fill="#FFFFFF" stroke="#4A271B" strokeWidth="1.8" />
            <ellipse cx="207" cy="227" rx="6.8" ry="8" fill="#3B1E14" stroke="none" />
            <circle cx="204" cy="223" r="2.7" fill="#FFFFFF" stroke="none" />
            <circle cx="210" cy="230" r="1.3" fill="#FFFFFF" stroke="none" />
            <path d="M 193,222 C 197,215 211,215 215,223" fill="none" stroke="#3B1E14" strokeWidth="2.6" />
          </g>

          <path d="M 182,238 C 184,240 186,240 187,238" fill="none" stroke="#9E634B" strokeWidth="1.8" />
          <path d="M 174,248 C 180,256 188,256 194,248 Z" fill="#D9453B" stroke="#7A2A22" strokeWidth="1.4" />

          <circle cx="192" cy="241" r="5" fill="none" stroke={`url(#${id("goldGrad")})`} strokeWidth="1.7" />
          <path d="M 197,243 C 206,248 216,244 224,235" fill="none" stroke={`url(#${id("goldGrad")})`} strokeWidth="1.4" />
        </g>

        <g className="svg-bride-garland-rig">
          <g className="svg-bride-arm-right">
            <path
              d="M 213,284 C 228,292 238,302 242,314 L 228,322 C 224,312 218,304 211,298 A 8,8 0 0 1 213,284 Z"
              fill={`url(#${id("sareeRed")})`}
              stroke="none"
            />
            <path
              d="M 218,286 C 228,292 238,302 242,314 L 228,322 C 224,312 218,304 214,298"
              fill="none"
              stroke="#5A332A"
              strokeWidth="2.3"
            />
            <path d="M 240,308 L 226,317 L 229,324 L 243,315 Z" fill={`url(#${id("goldGrad")})`} strokeWidth="1.6" />
            <path
              d="M 239,317 C 248,326 258,322 266,306 L 256,298 C 250,308 244,312 232,320 Z"
              fill={`url(#${id("skinTone")})`}
              strokeWidth="2.2"
            />
            <g strokeWidth="1.2">
              <rect
                x="249"
                y="302"
                width="12"
                height="12"
                rx="2.5"
                fill={`url(#${id("goldGrad")})`}
                transform="rotate(-38, 255, 308)"
              />
              <line x1="252" y1="303" x2="258" y2="313" stroke="#C62828" strokeWidth="2" />
              <line x1="255" y1="301" x2="261" y2="311" stroke="#FFFFFF" strokeWidth="1.6" />
            </g>
          </g>

          <g>
            <path
              d="M 212,316 C 216,364 242,382 256,370 C 272,356 270,324 262,302"
              fill="none"
              stroke="#5A332A"
              strokeWidth="14"
            />
            <path
              d="M 212,316 C 216,364 242,382 256,370 C 272,356 270,324 262,302"
              fill="none"
              stroke="#FFFDF8"
              strokeWidth="10"
              strokeDasharray="6 4"
            />
            <path
              d="M 212,316 C 216,364 242,382 256,370 C 272,356 270,324 262,302"
              fill="none"
              stroke="#F4EBDD"
              strokeWidth="6.5"
            />
            <circle cx="220" cy="348" r="5.4" fill="#D93B2E" strokeWidth="1.5" />
            <circle cx="266" cy="336" r="5.4" fill="#D93B2E" strokeWidth="1.5" />
            <circle cx="246" cy="374" r="5.6" fill="#D93B2E" strokeWidth="1.5" />
          </g>

          <g className="svg-bride-arm-left">
            <path
              d="M 153,284 C 140,294 134,308 134,322 L 150,326 C 152,314 156,304 161,297 A 8,8 0 0 1 153,284 Z"
              fill={`url(#${id("sareeRed")})`}
              stroke="none"
            />
            <path
              d="M 150,286 C 140,294 134,308 134,322 L 150,326 C 152,314 154,304 158,296"
              fill="none"
              stroke="#5A332A"
              strokeWidth="2.3"
            />
            <path d="M 134,316 L 151,320 L 150,328 L 133,324 Z" fill={`url(#${id("goldGrad")})`} strokeWidth="1.6" />
            <path
              d="M 136,326 C 138,342 152,348 172,340 L 210,324 L 206,312 L 166,326 C 156,330 150,328 148,325 Z"
              fill={`url(#${id("skinTone")})`}
              strokeWidth="2.2"
            />
            <g strokeWidth="1.2">
              <rect
                x="190"
                y="314"
                width="13"
                height="13"
                rx="2.5"
                fill={`url(#${id("goldGrad")})`}
                transform="rotate(-18, 196, 320)"
              />
              <line x1="194" y1="314" x2="198" y2="326" stroke="#C62828" strokeWidth="2" />
              <line x1="198" y1="313" x2="202" y2="325" stroke="#FFFFFF" strokeWidth="1.6" />
            </g>
          </g>

          <ellipse cx="212" cy="316" rx="8.5" ry="7" fill={`url(#${id("skinTone")})`} strokeWidth="2" />
          <ellipse cx="262" cy="302" rx="8.5" ry="7" fill={`url(#${id("skinTone")})`} strokeWidth="2" />
        </g>
      </g>

      <g className="svg-groom" stroke="#5A332A" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M 388,518 C 378,524 368,530 368,535 C 376,539 392,537 400,530 L 402,518 Z"
          fill={`url(#${id("skinTone")})`}
          strokeWidth="2.2"
        />
        <path
          d="M 440,518 C 450,524 460,530 460,535 C 452,539 436,537 428,530 L 426,518 Z"
          fill={`url(#${id("skinTone")})`}
          strokeWidth="2.2"
        />

        <path
          d="M 366,452 L 378,520 C 388,524 398,522 404,516 L 414,520 L 424,516 C 430,522 440,524 450,520 L 462,452 Z"
          fill={`url(#${id("creamCloth")})`}
          strokeWidth="2.5"
        />
        <path
          d="M 372,472 C 384,482 396,484 404,478 M 375,490 C 386,498 396,500 404,494 M 378,506 C 388,512 396,512 402,508"
          fill="none"
          stroke="#B69E86"
          strokeWidth="1.8"
        />
        <path
          d="M 456,472 C 444,482 432,484 424,478 M 453,490 C 442,498 432,500 424,494 M 450,506 C 440,512 432,512 426,508"
          fill="none"
          stroke="#B69E86"
          strokeWidth="1.8"
        />
        <path
          d="M 402,460 L 402,520 C 410,523 418,523 426,520 L 426,460 Z"
          fill={`url(#${id("creamCloth")})`}
          strokeWidth="2"
        />
        <line x1="407" y1="462" x2="407" y2="520" stroke={`url(#${id("goldGrad")})`} strokeWidth="2.2" />
        <line x1="421" y1="462" x2="421" y2="520" stroke={`url(#${id("goldGrad")})`} strokeWidth="2.2" />

        <path
          d="M 368,276 C 364,332 358,402 354,456 C 388,466 440,466 474,456 C 470,402 464,332 460,276 C 438,266 390,266 368,276 Z"
          fill={`url(#${id("creamCloth")})`}
          strokeWidth="2.6"
        />
        <path d="M 355,448 C 388,458 440,458 473,448" fill="none" stroke={`url(#${id("goldGrad")})`} strokeWidth="3.2" />

        <path
          d="M 438,272 L 460,276 L 468,444 L 440,444 Z"
          fill={`url(#${id("creamCloth")})`}
          strokeWidth="2.2"
        />
        <path d="M 445,274 L 451,443 M 454,275 L 460,443" fill="none" stroke="#D5C2AA" strokeWidth="1.3" />
        <path
          d="M 441,434 L 467,434 M 441,440 L 467,440"
          fill="none"
          stroke={`url(#${id("goldGrad")})`}
          strokeWidth="2.6"
        />

        <path
          d="M 398,260 L 398,276 L 414,282 L 430,276 L 430,260 Z"
          fill={`url(#${id("creamCloth")})`}
          strokeWidth="2.2"
        />
        <line x1="414" y1="282" x2="414" y2="332" stroke="#7A5A46" strokeWidth="1.8" />
        <circle cx="414" cy="296" r="2" fill="#C9A26B" stroke="none" />
        <circle cx="414" cy="308" r="2" fill="#C9A26B" stroke="none" />

        <path
          d="M 403,250 L 403,270 C 409,275 419,275 425,270 L 425,250 Z"
          fill={`url(#${id("skinTone")})`}
          strokeWidth="2.2"
        />

        <g className="svg-groom-head">
          <ellipse cx="362" cy="212" rx="8.5" ry="12" fill={`url(#${id("skinTone")})`} strokeWidth="2.4" />
          <ellipse cx="466" cy="212" rx="8.5" ry="12" fill={`url(#${id("skinTone")})`} strokeWidth="2.4" />

          <path
            d="M 366,194 C 366,160 462,160 462,194 C 462,234 442,258 414,258 C 386,258 366,234 366,194 Z"
            fill={`url(#${id("skinTone")})`}
            strokeWidth="2.6"
          />
          <path
            d="M 369,220 C 372,242 392,258 414,258 C 436,258 456,242 459,220 C 448,232 436,236 428,232 C 422,227 406,227 400,232 C 392,236 380,232 369,220 Z"
            fill="#8E6C58"
            opacity="0.58"
            stroke="#6E4F3D"
            strokeWidth="1.6"
          />
          <path
            d="M 400,235 C 407,232 421,232 428,235 C 426,243 420,247 414,247 C 408,247 402,243 400,235 Z"
            fill="#F5C19B"
            opacity="0.65"
            stroke="none"
          />

          <path
            d="M 360,172 C 359,188 362,200 366,204 C 369,192 372,182 376,176 C 386,168 398,172 412,172 C 428,172 442,166 452,176 C 456,182 459,192 462,204 C 466,200 469,188 468,172 Z"
            fill={`url(#${id("hairBrown")})`}
            strokeWidth="2.2"
          />

          <ellipse cx="380" cy="222" rx="11" ry="6.5" fill={`url(#${id("blush")})`} stroke="none" />
          <ellipse cx="444" cy="222" rx="11" ry="6.5" fill={`url(#${id("blush")})`} stroke="none" />

          <path d="M 376,191 C 383,185 394,185 400,189" fill="none" stroke="#3B1E14" strokeWidth="3.8" />
          <path d="M 424,189 C 430,185 441,185 448,191" fill="none" stroke="#3B1E14" strokeWidth="3.8" />

          <g className="svg-eye" data-origin="389 208">
            <ellipse cx="389" cy="208" rx="9.5" ry="10.5" fill="#FFFFFF" stroke="#4A271B" strokeWidth="1.8" />
            <ellipse cx="386" cy="208" rx="7" ry="8.2" fill="#3B1E14" stroke="none" />
            <circle cx="383" cy="204" r="2.7" fill="#FFFFFF" stroke="none" />
            <circle cx="389" cy="211" r="1.3" fill="#FFFFFF" stroke="none" />
          </g>
          <g className="svg-eye" data-origin="435 208">
            <ellipse cx="435" cy="208" rx="9.5" ry="10.5" fill="#FFFFFF" stroke="#4A271B" strokeWidth="1.8" />
            <ellipse cx="432" cy="208" rx="7" ry="8.2" fill="#3B1E14" stroke="none" />
            <circle cx="429" cy="204" r="2.7" fill="#FFFFFF" stroke="none" />
            <circle cx="435" cy="211" r="1.3" fill="#FFFFFF" stroke="none" />
          </g>

          <path d="M 410,220 C 412,222 414,222 416,220" fill="none" stroke="#9E634B" strokeWidth="2" />
          <path d="M 400,234 C 407,242 417,242 424,234" fill="none" stroke="#6E4434" strokeWidth="2.4" />

          <g>
            <path d="M 358,178 L 352,276" fill="none" stroke="#5A332A" strokeWidth="4.4" />
            <path d="M 358,178 L 352,276" fill="none" stroke="#F7EFE2" strokeWidth="2.1" />
            <circle cx="352" cy="278" r="3.5" fill={`url(#${id("goldGrad")})`} strokeWidth="1.5" />

            <path d="M 470,178 L 476,276" fill="none" stroke="#5A332A" strokeWidth="4.4" />
            <path d="M 470,178 L 476,276" fill="none" stroke="#F7EFE2" strokeWidth="2.1" />
            <circle cx="476" cy="278" r="3.5" fill={`url(#${id("goldGrad")})`} strokeWidth="1.5" />
          </g>

          <g>
            <path
              d="M 414,32 C 404,44 395,58 390,72 C 406,68 422,68 438,72 C 433,58 424,44 414,32 Z"
              fill={`url(#${id("toporGrad")})`}
              strokeWidth="2.4"
            />
            <path
              d="M 390,72 C 384,84 380,96 378,108 C 402,101 426,101 450,108 C 448,96 444,84 438,72 C 422,67 406,67 390,72 Z"
              fill={`url(#${id("toporGrad")})`}
              strokeWidth="2.4"
            />
            <path
              d="M 378,108 C 371,122 365,136 361,152 C 396,141 432,141 467,152 C 463,136 457,122 450,108 C 426,100 402,100 378,108 Z"
              fill={`url(#${id("toporGrad")})`}
              strokeWidth="2.5"
            />
            <path
              d="M 361,152 C 358,160 355,168 353,177 C 390,159 438,159 475,177 C 473,168 470,160 467,152 C 432,140 396,140 361,152 Z"
              fill={`url(#${id("toporGrad")})`}
              strokeWidth="2.5"
            />
            <path
              d="M 353,177 C 390,159 438,159 475,177 L 474,183 C 438,165 390,165 354,183 Z"
              fill="#EFE4D2"
              strokeWidth="2.2"
            />
          </g>
        </g>

        <g className="svg-groom-garland-rig">
          <g className="svg-groom-arm-right">
            <path
              d="M 373,276 C 356,292 344,310 338,322 L 348,330 C 358,322 368,312 378,298 A 9,9 0 0 1 373,276 Z"
              fill={`url(#${id("creamCloth")})`}
              stroke="none"
            />
            <path
              d="M 368,280 C 354,294 344,310 338,322 L 348,330 C 358,322 368,312 376,300"
              fill="none"
              stroke="#5A332A"
              strokeWidth="2.4"
            />
            <line x1="341" y1="319" x2="350" y2="328" stroke={`url(#${id("goldGrad")})`} strokeWidth="3.2" />
          </g>

          <g>
            <path
              d="M 338,316 C 334,364 352,388 368,378 C 384,366 392,340 388,324"
              fill="none"
              stroke="#5A332A"
              strokeWidth="14"
            />
            <path
              d="M 338,316 C 334,364 352,388 368,378 C 384,366 392,340 388,324"
              fill="none"
              stroke="#FFFDF8"
              strokeWidth="10"
              strokeDasharray="6 4"
            />
            <path
              d="M 338,316 C 334,364 352,388 368,378 C 384,366 392,340 388,324"
              fill="none"
              stroke="#F4EBDD"
              strokeWidth="6.5"
            />
            <circle cx="342" cy="350" r="5.4" fill="#D93B2E" strokeWidth="1.5" />
            <circle cx="386" cy="352" r="5.4" fill="#D93B2E" strokeWidth="1.5" />
            <circle cx="364" cy="382" r="5.6" fill="#D93B2E" strokeWidth="1.5" />
          </g>

          <g className="svg-groom-arm-left">
            <path
              d="M 455,277 C 470,302 470,328 458,340 C 444,352 418,348 390,336 L 392,320 C 416,330 436,332 446,326 C 450,318 448,304 442,292 A 9,9 0 0 1 455,277 Z"
              fill={`url(#${id("creamCloth")})`}
              stroke="none"
            />
            <path
              d="M 458,280 C 470,304 470,328 458,340 C 444,352 418,348 390,336 L 392,320 C 416,330 436,332 446,326 C 450,318 448,304 444,292"
              fill="none"
              stroke="#5A332A"
              strokeWidth="2.4"
            />
            <line x1="397" y1="322" x2="395" y2="337" stroke={`url(#${id("goldGrad")})`} strokeWidth="3.2" />
          </g>

          <ellipse cx="338" cy="316" rx="9" ry="7.5" fill={`url(#${id("skinTone")})`} strokeWidth="2.1" />
          <ellipse cx="388" cy="324" rx="9" ry="7.5" fill={`url(#${id("skinTone")})`} strokeWidth="2.1" />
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

        <use className="svg-sparkle" href={`#${id("sparkle")}`} transform="translate(264, 214) scale(0.75)" />
        <use className="svg-sparkle" href={`#${id("sparkle")}`} transform="translate(328, 224) scale(0.6)" />
        <use className="svg-sparkle" href={`#${id("sparkle")}`} transform="translate(298, 146) scale(0.6)" />
        <use className="svg-sparkle" href={`#${id("sparkle")}`} transform="translate(116, 186) scale(0.6)" />
        <use className="svg-sparkle" href={`#${id("sparkle")}`} transform="translate(490, 200) scale(0.65)" />
      </g>
    </svg>
  );
}
