const paths = {
  leaf: (
    <>
      <path d="M25 106C28 52 71 20 127 25C124 79 91 117 25 106Z" />
      <path d="M25 106C57 89 83 63 119 31M52 84L46 61M74 67L69 44M73 67L99 71M52 84L84 91" />
      <path d="M113 112C120 82 144 67 169 71C165 97 146 116 113 112Z" />
      <path d="M113 112L163 76M133 98L130 83M145 90L158 93" />
    </>
  ),
  conch: (
    <>
      <path d="M37 96C37 59 62 33 96 33C128 33 150 53 150 81C150 102 132 114 111 114H67C49 114 37 107 37 96Z" />
      <path d="M50 94C50 67 69 48 94 48C116 48 132 61 132 80C132 94 121 103 107 103H67C57 103 50 100 50 94Z" />
      <path d="M149 81L166 73L164 91L149 87M79 48L72 34M95 45L95 30M110 49L119 37M45 113L39 124M62 116L60 129M80 116L82 129" />
      <circle cx="95" cy="76" r="10" />
    </>
  ),
  lotus: (
    <>
      <path d="M96 123C62 105 45 83 54 59C72 66 86 82 96 103C106 82 120 66 138 59C147 83 130 105 96 123Z" />
      <path d="M96 111C75 91 76 67 96 46C116 67 117 91 96 111Z" />
      <path d="M48 99C29 90 19 75 22 58C43 63 57 76 63 94M144 99C163 90 173 75 170 58C149 63 135 76 129 94" />
      <path d="M45 127C68 137 124 137 147 127M63 140C80 146 112 146 129 140M96 123V150" />
      <circle cx="96" cy="101" r="4" fill="currentColor" />
    </>
  ),
  topor: (
    <>
      <path d="M67 130V119C59 111 56 99 59 88L66 61L78 76L83 37L96 65L109 31L119 68L134 50L138 83C141 99 135 112 125 120V130Z" />
      <path d="M67 130H125M69 111H132M64 92H136M72 70L132 70M83 48L119 48M96 65V111M77 87L96 101L117 84M84 119L96 108L109 119" />
      <circle cx="96" cy="90" r="5" />
    </>
  ),
  dhunuchi: (
    <>
      <path d="M56 60H137L126 91C122 102 113 109 101 109H92C80 109 71 102 67 91L56 60Z" />
      <path d="M84 109L77 138M109 109L116 138M75 138H118M69 58C61 46 74 41 68 28M96 57C87 43 103 39 96 23M123 58C115 45 131 40 124 28" />
      <path d="M64 70H130M72 83H125" />
    </>
  ),
};

export default function RitualArtwork({ motif = "lotus", className = "" }) {
  return (
    <svg
      className={`ritual-artwork ritual-artwork--${motif} ${className}`}
      viewBox="0 0 192 170"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M96 9V16M92 12H100M18 151H174" opacity=".55" />
      {paths[motif] || paths.lotus}
    </svg>
  );
}
