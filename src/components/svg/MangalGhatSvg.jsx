import { useId } from "react";

export default function MangalGhatSvg({ className = "", ...props }) {
  const uid = useId().replace(/:/g, "");
  const id = (name) => `${uid}-${name}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 420 480"
      className={`bengali-svg mangal-ghat-svg ${className}`}
      role="img"
      aria-label="Auspicious Bengali Mangal Ghat with mango leaves and coconut"
      {...props}
    >
      <defs>
        <linearGradient id={id("potRed")} x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#F05242" />
          <stop offset="45%" stopColor="#D93224" />
          <stop offset="85%" stopColor="#B52016" />
          <stop offset="100%" stopColor="#961810" />
        </linearGradient>

        <linearGradient id={id("goldGrad")} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#D9981E" />
          <stop offset="30%" stopColor="#FDE073" />
          <stop offset="70%" stopColor="#F1BC42" />
          <stop offset="100%" stopColor="#C98416" />
        </linearGradient>

        <linearGradient id={id("daabGreen")} x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#A6D455" />
          <stop offset="50%" stopColor="#76B038" />
          <stop offset="100%" stopColor="#4A8224" />
        </linearGradient>

        <linearGradient id={id("daabStalk")} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8BC042" />
          <stop offset="100%" stopColor="#4B7A22" />
        </linearGradient>

        <linearGradient id={id("leafGreen")} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#68B857" />
          <stop offset="55%" stopColor="#439639" />
          <stop offset="100%" stopColor="#2B6E24" />
        </linearGradient>

        <linearGradient id={id("sindoorRed")} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F0392E" />
          <stop offset="100%" stopColor="#C41910" />
        </linearGradient>

        <clipPath id={id("potBellyClip")}>
          <path d="M 176,252 C 122,262 96,304 102,348 C 107,386 138,412 168,424 L 180,446 L 240,446 L 252,424 C 282,412 313,386 318,348 C 324,304 298,262 244,252 Z" />
        </clipPath>

        <g id={id("alpana-star")} fill="#FFFDF8">
          <path d="M 0,-28 C 3.5,-16 3.5,-6 0,0 C -3.5,-6 -3.5,-16 0,-28 Z" />
          <path d="M 0,28 C 3.5,16 3.5,6 0,0 C -3.5,6 -3.5,16 0,28 Z" />
          <path d="M -26,0 C -15,-3.5 -6,-3.5 0,0 C -6,3.5 -15,3.5 -26,0 Z" />
          <path d="M 26,0 C 15,-3.5 6,-3.5 0,0 C 6,3.5 15,3.5 26,0 Z" />
          <path d="M 0,-20 C 3,-12 3,-5 0,0 C -3,-5 -3,-12 0,-20 Z" transform="rotate(45)" />
          <path d="M 0,-20 C 3,-12 3,-5 0,0 C -3,-5 -3,-12 0,-20 Z" transform="rotate(135)" />
          <path d="M 0,-20 C 3,-12 3,-5 0,0 C -3,-5 -3,-12 0,-20 Z" transform="rotate(225)" />
          <path d="M 0,-20 C 3,-12 3,-5 0,0 C -3,-5 -3,-12 0,-20 Z" transform="rotate(315)" />
          <path d="M 0,-14 C 1.8,-9 1.8,-4 0,0 C -1.8,-4 -1.8,-9 0,-14 Z" transform="rotate(22.5)" />
          <path d="M 0,-14 C 1.8,-9 1.8,-4 0,0 C -1.8,-4 -1.8,-9 0,-14 Z" transform="rotate(67.5)" />
          <path d="M 0,-14 C 1.8,-9 1.8,-4 0,0 C -1.8,-4 -1.8,-9 0,-14 Z" transform="rotate(112.5)" />
          <path d="M 0,-14 C 1.8,-9 1.8,-4 0,0 C -1.8,-4 -1.8,-9 0,-14 Z" transform="rotate(157.5)" />
          <path d="M 0,-14 C 1.8,-9 1.8,-4 0,0 C -1.8,-4 -1.8,-9 0,-14 Z" transform="rotate(202.5)" />
          <path d="M 0,-14 C 1.8,-9 1.8,-4 0,0 C -1.8,-4 -1.8,-9 0,-14 Z" transform="rotate(247.5)" />
          <path d="M 0,-14 C 1.8,-9 1.8,-4 0,0 C -1.8,-4 -1.8,-9 0,-14 Z" transform="rotate(292.5)" />
          <path d="M 0,-14 C 1.8,-9 1.8,-4 0,0 C -1.8,-4 -1.8,-9 0,-14 Z" transform="rotate(337.5)" />
          <circle cx="0" cy="0" r="3" fill="#FDE073" />
        </g>

        <g id={id("mango-leaf")}>
          <path
            d="M 0,0 C 12,18 16,52 10,76 C 6,90 2,98 0,104 C -2,98 -6,90 -10,76 C -16,52 -12,18 0,0 Z"
            fill={`url(#${id("leafGreen")})`}
            stroke="#5A332A"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M 0,4 L 0,98" fill="none" stroke="#9EE08E" strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />
          <path
            d="M 0,24 L 8,32 M 0,40 L 10,49 M 0,56 L 9,65 M 0,72 L 6,80"
            fill="none"
            stroke="#9EE08E"
            strokeWidth="1.1"
            strokeLinecap="round"
            opacity="0.7"
          />
          <path
            d="M 0,24 L -8,32 M 0,40 L -10,49 M 0,56 L -9,65 M 0,72 L -6,80"
            fill="none"
            stroke="#9EE08E"
            strokeWidth="1.1"
            strokeLinecap="round"
            opacity="0.7"
          />
        </g>

        <path
          id={id("sparkle")}
          d="M 0,-11 C 1.6,-3.5 3.5,-1.6 11,0 C 3.5,1.6 1.6,3.5 0,11 C -1.6,3.5 -3.5,1.6 -11,0 C -3.5,-1.6 -1.6,-3.5 0,-11 Z"
          fill="#F2C25B"
        />
      </defs>

      <g className="svg-ghat-body">
        <g stroke="#5A332A" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M 118,186 C 112,186 110,200 120,204 C 148,210 166,226 174,252 L 246,252 C 254,226 272,210 300,204 C 310,200 308,186 302,186 Z"
            fill={`url(#${id("potRed")})`}
            strokeWidth="2.6"
          />
          <path d="M 116,192 L 304,192" fill="none" stroke="#FFFDF8" strokeWidth="4.5" />
          <path d="M 116,187 L 304,187" fill="none" stroke={`url(#${id("goldGrad")})`} strokeWidth="4" />
          <path
            d="M 118,186 C 112,186 110,200 120,204 C 148,210 166,226 174,252 L 246,252 C 254,226 272,210 300,204 C 310,200 308,186 302,186 Z"
            fill="none"
            stroke="#5A332A"
            strokeWidth="2.6"
          />

          <path d="M 172,244 C 194,250 226,250 248,244" fill="none" stroke={`url(#${id("goldGrad")})`} strokeWidth="2.8" />
          <path d="M 173,251 C 194,257 226,257 247,251" fill="none" stroke={`url(#${id("goldGrad")})`} strokeWidth="2.4" />
          <g fill="#FDE073" stroke="none">
            <circle cx="182" cy="249" r="2.6" />
            <circle cx="191" cy="251" r="2.6" />
            <circle cx="200" cy="252" r="2.6" />
            <circle cx="210" cy="253" r="2.6" />
            <circle cx="220" cy="252" r="2.6" />
            <circle cx="229" cy="251" r="2.6" />
            <circle cx="238" cy="249" r="2.6" />
          </g>

          <path
            d="M 176,252 C 122,262 96,304 102,348 C 107,386 138,412 168,424 L 180,446 L 240,446 L 252,424 C 282,412 313,386 318,348 C 324,304 298,262 244,252 Z"
            fill={`url(#${id("potRed")})`}
            strokeWidth="2.6"
          />

          <g clipPath={`url(#${id("potBellyClip")})`} stroke="none">
            <ellipse cx="148" cy="316" rx="22" ry="42" fill="#FF8C7A" opacity="0.22" transform="rotate(18, 148, 316)" />

            <g fill="#FFFDF8">
              <ellipse cx="144" cy="264" rx="4" ry="11" transform="rotate(34, 144, 264)" />
              <ellipse cx="157" cy="268" rx="4.2" ry="12" transform="rotate(26, 157, 268)" />
              <ellipse cx="171" cy="272" rx="4.3" ry="12.5" transform="rotate(18, 171, 272)" />
              <ellipse cx="184" cy="275" rx="4.4" ry="13" transform="rotate(11, 184, 275)" />
              <ellipse cx="197" cy="277" rx="4.5" ry="13" transform="rotate(5, 197, 277)" />
              <ellipse cx="210" cy="278" rx="4.5" ry="13" />
              <ellipse cx="223" cy="277" rx="4.5" ry="13" transform="rotate(-5, 223, 277)" />
              <ellipse cx="236" cy="275" rx="4.4" ry="13" transform="rotate(-11, 236, 275)" />
              <ellipse cx="249" cy="272" rx="4.3" ry="12.5" transform="rotate(-18, 249, 272)" />
              <ellipse cx="263" cy="268" rx="4.2" ry="12" transform="rotate(-26, 263, 268)" />
              <ellipse cx="276" cy="264" rx="4" ry="11" transform="rotate(-34, 276, 264)" />
            </g>

            <path d="M 114,274 C 160,302 260,302 306,274" fill="none" stroke={`url(#${id("goldGrad")})`} strokeWidth="2.6" />
            <path
              d="M 108,283 C 156,312 264,312 312,283"
              fill="none"
              stroke="#FFFDF8"
              strokeWidth="4.5"
              strokeDasharray="1 8"
              strokeLinecap="round"
            />
            <path d="M 104,291 C 154,320 266,320 316,291" fill="none" stroke={`url(#${id("goldGrad")})`} strokeWidth="2.6" />

            <use href={`#${id("alpana-star")}`} transform="translate(106, 332) scale(0.75, 0.92)" />
            <use href={`#${id("alpana-star")}`} transform="translate(154, 342) scale(0.95)" />
            <use href={`#${id("alpana-star")}`} transform="translate(210, 348) scale(1.06)" />
            <use href={`#${id("alpana-star")}`} transform="translate(266, 342) scale(0.95)" />
            <use href={`#${id("alpana-star")}`} transform="translate(314, 332) scale(0.75, 0.92)" />

            <path d="M 96,362 C 152,396 268,396 324,362" fill="none" stroke={`url(#${id("goldGrad")})`} strokeWidth="2.6" />
            <path
              d="M 98,371 C 154,405 266,405 322,371"
              fill="none"
              stroke="#FFFDF8"
              strokeWidth="4.5"
              strokeDasharray="1 8"
              strokeLinecap="round"
            />
            <path d="M 102,380 C 156,414 264,414 318,380" fill="none" stroke={`url(#${id("goldGrad")})`} strokeWidth="2.6" />

            <g fill="#FFFDF8">
              <ellipse cx="136" cy="400" rx="3.8" ry="10" transform="rotate(-26, 136, 400)" />
              <ellipse cx="149" cy="406" rx="4" ry="11" transform="rotate(-20, 149, 406)" />
              <ellipse cx="163" cy="410" rx="4.2" ry="11.5" transform="rotate(-14, 163, 410)" />
              <ellipse cx="178" cy="414" rx="4.3" ry="12" transform="rotate(-8, 178, 414)" />
              <ellipse cx="194" cy="416" rx="4.4" ry="12" transform="rotate(-3, 194, 416)" />
              <ellipse cx="210" cy="417" rx="4.4" ry="12" />
              <ellipse cx="226" cy="416" rx="4.4" ry="12" transform="rotate(3, 226, 416)" />
              <ellipse cx="242" cy="414" rx="4.3" ry="12" transform="rotate(8, 242, 414)" />
              <ellipse cx="257" cy="410" rx="4.2" ry="11.5" transform="rotate(14, 257, 410)" />
              <ellipse cx="271" cy="406" rx="4" ry="11" transform="rotate(20, 271, 406)" />
              <ellipse cx="284" cy="400" rx="3.8" ry="10" transform="rotate(26, 284, 400)" />
            </g>

            <path d="M 148,424 C 180,438 240,438 272,424" fill="none" stroke={`url(#${id("goldGrad")})`} strokeWidth="2.6" />
            <path
              d="M 164,432 C 188,442 232,442 256,432"
              fill="none"
              stroke="#FFFDF8"
              strokeWidth="4"
              strokeDasharray="1 7"
              strokeLinecap="round"
            />
            <path d="M 172,440 C 194,447 226,447 248,440" fill="none" stroke={`url(#${id("goldGrad")})`} strokeWidth="2.4" />
          </g>

          <path
            d="M 176,252 C 122,262 96,304 102,348 C 107,386 138,412 168,424 L 180,446 L 240,446 L 252,424 C 282,412 313,386 318,348 C 324,304 298,262 244,252"
            fill="none"
            stroke="#5A332A"
            strokeWidth="2.6"
          />
        </g>

        <g className="svg-mango-leaves">
          <g className="svg-mango-leaf">
            <use href={`#${id("mango-leaf")}`} transform="translate(154, 168) rotate(36) scale(0.84)" />
          </g>
          <g className="svg-mango-leaf">
            <use href={`#${id("mango-leaf")}`} transform="translate(266, 168) rotate(-36) scale(0.84)" />
          </g>
          <g className="svg-mango-leaf">
            <use href={`#${id("mango-leaf")}`} transform="translate(178, 174) rotate(18) scale(0.96)" />
          </g>
          <g className="svg-mango-leaf">
            <use href={`#${id("mango-leaf")}`} transform="translate(242, 174) rotate(-18) scale(0.96)" />
          </g>
          <g className="svg-mango-leaf">
            <use href={`#${id("mango-leaf")}`} transform="translate(210, 176) scale(1.0)" />
          </g>
        </g>

        <g stroke="#5A332A" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M 110,126 C 102,106 94,84 86,62 C 80,46 74,34 68,24 L 74,21 C 80,32 87,46 93,62 C 101,82 108,102 117,122 Z"
            fill={`url(#${id("daabStalk")})`}
            strokeWidth="2.2"
          />
          <path
            d="M 114,126 C 108,144 100,158 88,170 C 84,174 88,182 96,184 C 104,186 106,178 108,170 C 112,158 117,146 122,136 Z"
            fill={`url(#${id("daabStalk")})`}
            strokeWidth="2.2"
          />
          <ellipse cx="94" cy="178" rx="6" ry="3.5" fill="#BBD96C" strokeWidth="1.6" transform="rotate(24, 94, 178)" />

          <path
            d="M 128,100 C 112,108 106,124 108,140 C 110,156 118,168 132,174 C 126,154 126,122 128,100 Z"
            fill="#6BA134"
            strokeWidth="2.3"
          />
          <path d="M 118,116 C 112,128 112,146 119,160" fill="none" stroke="#9ED158" strokeWidth="1.8" />

          <path
            d="M 124,114 C 142,78 190,66 232,74 C 276,82 308,106 312,132 C 316,154 302,174 276,186 C 242,202 184,202 146,184 C 122,172 114,142 124,114 Z"
            fill={`url(#${id("daabGreen")})`}
            strokeWidth="2.6"
          />

          <path d="M 148,104 C 176,80 232,76 274,94 C 254,84 190,82 148,104 Z" fill="#C4E87B" opacity="0.45" stroke="none" />
          <path
            d="M 136,162 C 174,186 246,188 296,160 C 280,184 220,198 164,184 C 148,180 138,172 136,162 Z"
            fill="#3E6E1E"
            opacity="0.32"
            stroke="none"
          />

          <g fill={`url(#${id("sindoorRed")})`} stroke="#8A1A12" strokeWidth="1.8" strokeLinejoin="round">
            <circle cx="212" cy="103" r="10.5" />
            <path d="M 207,114 L 217,114 L 217,128 L 238,128 L 238,105 C 242,107 245,114 245,124 L 245,134 C 245,137 242,138 238,138 L 218,138 L 218,145 L 240,145 C 244,145 246,147 246,151 L 246,166 C 246,171 243,174 240,174 L 238,154 L 218,154 L 212,167 L 206,154 L 186,154 L 184,174 C 181,174 178,171 178,166 L 178,151 C 178,147 180,145 184,145 L 206,145 L 206,138 L 186,138 C 182,138 179,137 179,134 L 179,124 C 179,114 182,107 186,105 L 186,128 L 207,128 Z" />
          </g>
        </g>
      </g>

      <g className="svg-accents">
        <use className="svg-sparkle" href={`#${id("sparkle")}`} transform="translate(332, 92) scale(0.8)" />
        <use className="svg-sparkle" href={`#${id("sparkle")}`} transform="translate(348, 118) scale(0.45)" />
        <use className="svg-sparkle" href={`#${id("sparkle")}`} transform="translate(88, 258) scale(0.7)" />
        <use className="svg-sparkle" href={`#${id("sparkle")}`} transform="translate(340, 294) scale(0.65)" />
        <use className="svg-sparkle" href={`#${id("sparkle")}`} transform="translate(324, 412) scale(0.5)" />
        <circle cx="114" cy="232" r="3.4" fill="#F2C25B" />
        <circle cx="326" cy="264" r="3.2" fill="#E87A6D" />
        <circle cx="96" cy="402" r="3.2" fill="#F2C25B" />
      </g>
    </svg>
  );
}
