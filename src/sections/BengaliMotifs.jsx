/**
 * Bengali wedding decorative SVG collection.
 * Designed for deep maroon backgrounds and antique-gold accents.
 *
 * Every motif exposes named SVG groups for GSAP animation.
 */

const GOLD = "#D5A63F";
const LIGHT_GOLD = "#F0D17A";
const GREEN = "#71813D";
const WHITE = "#F5E9D1";

/* -----------------------------------------
   1. LORD GANESHA
------------------------------------------ */

export function GaneshaMotif({ className = "", color = GOLD, highlight = LIGHT_GOLD }) {
  return (
    <svg
      viewBox="0 0 400 400"
      className={`bengali-motif ganesha-motif ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      role="img"
      aria-label="Decorative Lord Ganesha illustration"
    >
      {/* Halo */}
      <g className="ganesha-halo" stroke={color}>
        <circle cx="200" cy="190" r="150" strokeWidth="1.5" />
        <circle cx="200" cy="190" r="138" strokeDasharray="3 8" />
        {Array.from({ length: 24 }, (_, i) => (
          <circle
            key={i}
            cx="200"
            cy="35"
            r="2.5"
            transform={`rotate(${i * 15} 200 190)`}
            fill={highlight}
          />
        ))}
      </g>

      {/* Crown */}
      <g className="ganesha-crown" stroke={highlight} strokeWidth="3">
        <path d="M155 102 Q200 24 245 102 L230 125 H170 Z" />
        <path d="M175 98 Q200 60 225 98" />
        <path d="M200 38 V83 M183 75 L200 55 L217 75" />
        <circle cx="200" cy="101" r="6" fill={color} />
      </g>

      {/* Ears */}
      <g className="ganesha-ears" stroke={color} strokeWidth="4" strokeLinejoin="round">
        <path d="M159 132 C108 91 86 151 124 194 Q143 207 164 183" />
        <path d="M241 132 C292 91 314 151 276 194 Q257 207 236 183" />
        <path d="M128 151 Q143 157 151 175" />
        <path d="M272 151 Q257 157 249 175" />
      </g>

      {/* Face */}
      <g
        className="ganesha-face"
        stroke={highlight}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M155 124 Q200 96 245 124 Q260 164 239 211 Q220 243 200 250 Q180 243 161 211 Q140 164 155 124Z" />
        <path d="M171 165 Q181 155 191 165" />
        <path d="M209 165 Q219 155 229 165" />
        <circle cx="182" cy="169" r="3" fill={color} />
        <circle cx="218" cy="169" r="3" fill={color} />
      </g>

      {/* Trunk */}
      <g
        className="ganesha-trunk"
        stroke={LIGHT_GOLD}
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M200 181 C202 208 226 218 215 244 C210 258 188 265 180 250" />
        <path d="M200 181 C199 206 205 220 196 233" />
      </g>

      {/* Tusks */}
      <g className="ganesha-tusks" stroke={color} strokeWidth="3">
        <path d="M174 190 L161 205 L174 207" />
        <path d="M226 190 L239 205 L226 207" />
      </g>

      {/* Body */}
      <g className="ganesha-body" stroke={color} strokeWidth="3.5" strokeLinejoin="round">
        <path d="M150 267 Q200 231 250 267 L270 335 Q200 370 130 335 Z" />
        <path d="M150 282 Q200 315 250 282" />
        <path d="M170 302 Q200 320 230 302" />
        <path d="M200 276 V340" />
      </g>

      {/* Lotus seat */}
      <g className="ganesha-lotus" stroke={highlight} strokeWidth="2">
        <path d="M200 344 Q168 309 151 344 Q175 357 200 344" />
        <path d="M200 344 Q232 309 249 344 Q225 357 200 344" />
        <path d="M200 344 Q180 324 185 359 Q200 365 215 359 Q220 324 200 344" />
        <path d="M115 362 Q200 385 285 362" />
      </g>
    </svg>
  );
}

/* -----------------------------------------
   2. BENGALI GROOM TOPOR
------------------------------------------ */

export function GroomTopor({ className = "", color = WHITE, accent = GOLD }) {
  return (
    <svg
      viewBox="0 0 240 300"
      className={`bengali-motif groom-topor ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      role="img"
      aria-label="Traditional Bengali groom's topor"
    >
      <g className="topor-crown" stroke={color} strokeWidth="3">
        <path d="M120 18 L103 47 L137 47 Z" />
        <path d="M103 47 L83 80 L157 80 L137 47" />
        <path d="M83 80 L65 120 L175 120 L157 80" />
        <path d="M65 120 L48 170 L192 170 L175 120" />
        <path d="M48 170 L30 220 L210 220 L192 170" />
      </g>

      <g className="topor-details" stroke={accent} strokeWidth="2" strokeLinecap="round">
        <path d="M120 25 V220" />
        <path d="M96 60 Q120 76 144 60" />
        <path d="M77 100 Q120 125 163 100" />
        <path d="M58 145 Q120 173 182 145" />
        <path d="M40 195 Q120 225 200 195" />
        {Array.from({ length: 5 }, (_, i) => (
          <circle key={i} cx="120" cy={65 + i * 35} r="4" fill={accent} />
        ))}
      </g>

      <g className="topor-base" stroke={color} strokeWidth="3">
        <path d="M30 220 Q120 244 210 220 L199 251 Q120 274 41 251 Z" />
        <path d="M41 251 Q120 280 199 251" />
      </g>

      <g className="topor-ornaments" fill={accent}>
        <circle cx="30" cy="220" r="4" />
        <circle cx="210" cy="220" r="4" />
        <circle cx="120" cy="18" r="5" />
      </g>
    </svg>
  );
}

/* -----------------------------------------
   3. BENGALI BRIDE MUKUT
------------------------------------------ */

export function BrideMukut({ className = "", color = WHITE, accent = GOLD }) {
  return (
    <svg
      viewBox="0 0 280 210"
      className={`bengali-motif bride-mukut ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      role="img"
      aria-label="Traditional Bengali bride's mukut"
    >
      <g className="mukut-outline" stroke={color} strokeWidth="3" strokeLinejoin="round">
        <path d="M35 165 Q20 125 45 105 Q53 65 85 70 Q105 20 140 35 Q175 20 195 70 Q227 65 235 105 Q260 125 245 165 Z" />
        <path d="M35 165 Q140 190 245 165" />
        <path d="M85 70 Q110 105 140 35 Q170 105 195 70" />
      </g>

      <g className="mukut-florals" stroke={accent} strokeWidth="2" strokeLinecap="round">
        <path d="M140 35 Q120 10 110 34 Q127 47 140 35" />
        <path d="M140 35 Q160 10 170 34 Q153 47 140 35" />
        <path d="M140 35 V70" />

        <path d="M85 70 Q60 40 52 73 Q72 90 85 70" />
        <path d="M195 70 Q220 40 228 73 Q208 90 195 70" />

        <path d="M45 105 Q75 110 85 140" />
        <path d="M235 105 Q205 110 195 140" />
      </g>

      <g className="mukut-beads" fill={accent}>
        {Array.from({ length: 9 }, (_, i) => (
          <circle
            key={i}
            cx={60 + i * 20}
            cy={150 - Math.sin((i * Math.PI) / 8) * 15}
            r="3"
          />
        ))}
      </g>

      <g className="mukut-base" stroke={color} strokeWidth="3">
        <path d="M25 165 Q140 195 255 165" />
        <path d="M50 177 Q140 202 230 177" />
      </g>
    </svg>
  );
}

/* -----------------------------------------
   4. BENGALI PAAN LEAF
------------------------------------------ */

export function PaanLeaf({
  className = "",
  color = GREEN,
  veinColor = GOLD,
  rotate = 0,
}) {
  return (
    <svg
      viewBox="0 0 200 280"
      className={`bengali-motif paan-leaf ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      role="img"
      aria-label="Decorative betel leaf"
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <g className="leaf-body">
        <path
          d="M100 260 C-10 175 5 45 100 15 C195 45 210 175 100 260Z"
          fill={color}
          fillOpacity=".22"
          stroke={veinColor}
          strokeWidth="3"
        />
      </g>

      <g className="leaf-veins" stroke={veinColor} strokeWidth="2" strokeLinecap="round">
        <path d="M100 260 Q100 125 100 15" />
        <path d="M100 190 Q55 160 35 100" />
        <path d="M100 190 Q145 160 165 100" />
        <path d="M100 145 Q58 120 48 65" />
        <path d="M100 145 Q142 120 152 65" />
        <path d="M100 95 Q77 75 75 40" />
        <path d="M100 95 Q123 75 125 40" />
      </g>

      <g className="leaf-details" fill={veinColor}>
        <circle cx="100" cy="15" r="3" />
        <circle cx="100" cy="260" r="3" />
      </g>
    </svg>
  );
}

/* -----------------------------------------
   5. PAAN PAIR — SUBHO DRISHTI
------------------------------------------ */

export function PaanPair({ className = "", ...props }) {
  return (
    <div className={`paan-pair ${className}`} aria-hidden="true" {...props}>
      <PaanLeaf className="paan-left" rotate={30} />
      <PaanLeaf className="paan-right" rotate={-30} />
    </div>
  );
}
