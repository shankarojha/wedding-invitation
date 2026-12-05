import { useId } from "react";

export default function MukutSvg({ className = "", ...props }) {
  const uid = useId().replace(/:/g, "");
  const id = (name) => `${uid}-${name}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="430 340 310 390"
      className={`bengali-svg mukut-svg ${className}`}
      role="img"
      aria-label="Traditional Bengali bride's shola mukut"
      {...props}
    >
      <defs>
        <linearGradient id={id("creamVertical")} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFBF5" />
          <stop offset="70%" stopColor="#FCECD9" />
          <stop offset="100%" stopColor="#F3D0B8" />
        </linearGradient>

        <linearGradient id={id("goldBand")} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#DF9E42" />
          <stop offset="30%" stopColor="#F8D27A" />
          <stop offset="65%" stopColor="#F1BC5B" />
          <stop offset="100%" stopColor="#D48E35" />
        </linearGradient>

        <linearGradient id={id("gemRed")} x1="20%" y1="10%" x2="80%" y2="90%">
          <stop offset="0%" stopColor="#F47A6D" />
          <stop offset="55%" stopColor="#D9453B" />
          <stop offset="100%" stopColor="#A62B23" />
        </linearGradient>

        <path
          id={id("sparkle")}
          d="M 0,-13 C 1.8,-4 4,-1.8 13,0 C 4,1.8 1.8,4 0,13 C -1.8,4 -4,1.8 -13,0 C -4,-1.8 -1.8,-4 0,-13 Z"
          fill="#ECC26F"
        />

        <g id={id("mukut-wing")}>
          <path
            d="M 526,568 C 492,556 462,566 446,584 C 455,594 452,606 444,616 C 460,624 478,622 496,608 Z"
            fill={`url(#${id("gemRed")})`}
            stroke="#7A4B3E"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M 526,574 C 498,566 472,576 460,594 C 468,602 468,610 464,618 C 482,616 502,604 522,592 Z"
            fill={`url(#${id("creamVertical")})`}
            stroke="#7A4B3E"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M 538,562 C 516,526 488,512 472,526 C 464,534 470,548 486,558 C 474,562 468,572 474,580 C 488,588 516,580 538,572 Z"
            fill={`url(#${id("creamVertical")})`}
            stroke="#7A4B3E"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path
            d="M 544,548 C 534,518 524,498 512,500 C 500,502 502,524 514,544 Z"
            fill="#FFF7EB"
            stroke="#7A4B3E"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M 513,508 C 511,505 507,507 509,511 C 511,513 513,515 513,515 C 513,515 515,513 517,511 C 519,507 515,505 513,508 Z"
            fill="#E37A70"
          />
          <path
            d="M 550,564 C 532,538 504,524 492,536 C 484,544 494,558 512,566 C 500,568 494,578 502,584 C 514,592 536,580 554,570 Z"
            fill={`url(#${id("goldBand")})`}
            stroke="#7A4B3E"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M 556,562 C 550,540 540,524 530,526 C 522,528 526,546 538,562 Z"
            fill={`url(#${id("goldBand")})`}
            stroke="#7A4B3E"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </g>
      </defs>

      <g className="svg-mukut-body">
        <g
          className="svg-mukut-ribbons"
          fill="#FCECD8"
          stroke="#7A4B3E"
          strokeWidth="2.1"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <path d="M 492,626 C 524,642 556,646 584,646 C 612,646 644,642 676,626 C 676,631 644,650 584,650 C 524,650 492,631 492,626 Z" />
          <path d="M 581,651 C 574,672 570,694 576,718 L 583,716 C 578,694 581,674 586,653 Z" />
          <path d="M 588,651 C 594,670 598,688 602,704 L 595,706 C 591,690 588,672 584,653 Z" />
          <path d="M 583,648 C 566,644 556,654 562,664 C 568,671 579,662 584,653 Z" />
          <path d="M 586,648 C 600,635 612,638 610,648 C 608,656 594,656 586,652 Z" />
          <circle cx="585" cy="649" r="5" fill="#F8DFBF" />
        </g>

        <g transform="translate(585, 396)">
          <path
            d="M 0,-42 C 13,-24 18,-8 14,4 C 9,14 -9,14 -14,4 C -18,-8 -13,-24 0,-42 Z"
            fill="#FFF7EB"
            stroke="#7A4B3E"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M 0,-26 C 7,-14 9,-4 6,2 C 3,7 -3,7 -6,2 C -9,-4 -7,-14 0,-26 Z"
            fill={`url(#${id("gemRed")})`}
            stroke="#7A4B3E"
            strokeWidth="1.8"
          />
          <ellipse cx="-2" cy="-10" rx="1.8" ry="3.2" fill="#FFFFFF" opacity="0.65" />
        </g>

        <g transform="translate(546, 412) rotate(-32)">
          <path
            d="M 0,-24 C 10,-12 12,0 8,8 C 4,14 -4,14 -8,8 C -12,0 -10,-12 0,-24 Z"
            fill="#FFF7EB"
            stroke="#7A4B3E"
            strokeWidth="2.2"
          />
          <path
            d="M 0,-14 C 5,-6 6,1 4,5 C 2,8 -2,8 -4,5 C -6,1 -5,-6 0,-14 Z"
            fill={`url(#${id("gemRed")})`}
            stroke="#7A4B3E"
            strokeWidth="1.5"
          />
        </g>
        <g transform="translate(624, 412) rotate(32)">
          <path
            d="M 0,-24 C 10,-12 12,0 8,8 C 4,14 -4,14 -8,8 C -12,0 -10,-12 0,-24 Z"
            fill="#FFF7EB"
            stroke="#7A4B3E"
            strokeWidth="2.2"
          />
          <path
            d="M 0,-14 C 5,-6 6,1 4,5 C 2,8 -2,8 -4,5 C -6,1 -5,-6 0,-14 Z"
            fill={`url(#${id("gemRed")})`}
            stroke="#7A4B3E"
            strokeWidth="1.5"
          />
        </g>

        <g transform="translate(523, 444) rotate(-52)">
          <path
            d="M 0,-22 C 10,-10 12,0 8,8 C 4,14 -4,14 -8,8 C -12,0 -10,-10 0,-22 Z"
            fill="#FFF7EB"
            stroke="#7A4B3E"
            strokeWidth="2.2"
          />
          <path
            d="M 0,-13 C 5,-5 6,2 4,6 C 2,8 -2,8 -4,6 C -6,2 -5,-5 0,-13 Z"
            fill={`url(#${id("goldBand")})`}
            stroke="#7A4B3E"
            strokeWidth="1.5"
          />
        </g>
        <g transform="translate(647, 444) rotate(52)">
          <path
            d="M 0,-22 C 10,-10 12,0 8,8 C 4,14 -4,14 -8,8 C -12,0 -10,-10 0,-22 Z"
            fill="#FFF7EB"
            stroke="#7A4B3E"
            strokeWidth="2.2"
          />
          <path
            d="M 0,-13 C 5,-5 6,2 4,6 C 2,8 -2,8 -4,6 C -6,2 -5,-5 0,-13 Z"
            fill={`url(#${id("goldBand")})`}
            stroke="#7A4B3E"
            strokeWidth="1.5"
          />
        </g>

        <g transform="translate(514, 479) rotate(-66)">
          <path
            d="M 0,-20 C 9,-9 11,0 7,7 C 4,13 -4,13 -7,7 C -11,0 -9,-9 0,-20 Z"
            fill="#FFF7EB"
            stroke="#7A4B3E"
            strokeWidth="2.2"
          />
          <path
            d="M 0,-11 C 5,-5 5,1 3,5 C 1,7 -1,7 -3,5 C -5,1 -5,-5 0,-11 Z"
            fill={`url(#${id("gemRed")})`}
            stroke="#7A4B3E"
            strokeWidth="1.5"
          />
        </g>
        <g transform="translate(656, 479) rotate(66)">
          <path
            d="M 0,-20 C 9,-9 11,0 7,7 C 4,13 -4,13 -7,7 C -11,0 -9,-9 0,-20 Z"
            fill="#FFF7EB"
            stroke="#7A4B3E"
            strokeWidth="2.2"
          />
          <path
            d="M 0,-11 C 5,-5 5,1 3,5 C 1,7 -1,7 -3,5 C -5,1 -5,-5 0,-11 Z"
            fill={`url(#${id("gemRed")})`}
            stroke="#7A4B3E"
            strokeWidth="1.5"
          />
        </g>

        <path
          d="M 585,408 C 618,434 638,480 634,524 C 632,544 614,562 585,562 C 556,562 538,544 536,524 C 532,480 552,434 585,408 Z"
          fill={`url(#${id("goldBand")})`}
          stroke="#7A4B3E"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path
          d="M 585,418 C 612,442 628,482 625,522 C 623,538 608,553 585,553 C 562,553 547,538 545,522 C 542,482 558,442 585,418 Z"
          fill="#FFF9F0"
          stroke="#7A4B3E"
          strokeWidth="2"
        />
        <path
          d="M 585,456 C 602,474 612,500 609,524 C 607,536 597,545 585,545 C 573,545 563,536 561,524 C 558,500 568,474 585,456 Z"
          fill="#FCEAD2"
          stroke="#C59D7F"
          strokeWidth="1.8"
        />

        <ellipse cx="585" cy="436" rx="5.5" ry="7.2" fill={`url(#${id("gemRed")})`} stroke="#7A4B3E" strokeWidth="1.6" />
        <circle cx="563" cy="466" r="4" fill={`url(#${id("gemRed")})`} stroke="#7A4B3E" strokeWidth="1.4" />
        <circle cx="607" cy="466" r="4" fill={`url(#${id("gemRed")})`} stroke="#7A4B3E" strokeWidth="1.4" />
        <g fill="#E5A94C" stroke="#7A4B3E" strokeWidth="1">
          <circle cx="573" cy="449" r="2.8" />
          <circle cx="597" cy="449" r="2.8" />
          <circle cx="556" cy="487" r="2.8" />
          <circle cx="614" cy="487" r="2.8" />
          <circle cx="552" cy="511" r="2.8" />
          <circle cx="618" cy="511" r="2.8" />
        </g>

        <use className="svg-mukut-wing-left" href={`#${id("mukut-wing")}`} />
        <use className="svg-mukut-wing-right" href={`#${id("mukut-wing")}`} transform="translate(1170, 0) scale(-1, 1)" />

        <g fill={`url(#${id("goldBand")})`} stroke="#7A4B3E" strokeWidth="2.1" strokeLinejoin="round">
          <ellipse cx="568" cy="555" rx="7" ry="12" transform="rotate(-24, 568, 555)" />
          <ellipse cx="602" cy="555" rx="7" ry="12" transform="rotate(24, 602, 555)" />
          <ellipse cx="585" cy="550" rx="8" ry="15" />
        </g>

        <path
          d="M 480,624 C 508,566 544,548 585,548 C 626,548 662,566 690,624 L 679,634 C 654,580 622,563 585,563 C 548,563 516,580 491,634 Z"
          fill={`url(#${id("goldBand")})`}
          stroke="#7A4B3E"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </g>

      <g className="svg-accents">
        <use className="svg-sparkle" href={`#${id("sparkle")}`} transform="translate(544, 378) scale(0.65)" />
        <use className="svg-sparkle" href={`#${id("sparkle")}`} transform="translate(696, 480) scale(1.0)" />
        <use className="svg-sparkle" href={`#${id("sparkle")}`} transform="translate(708, 636) scale(0.55)" />
        <circle cx="476" cy="482" r="4" fill="#DF685D" />
        <circle cx="712" cy="508" r="3.8" fill="#E8C284" />
      </g>
    </svg>
  );
}
