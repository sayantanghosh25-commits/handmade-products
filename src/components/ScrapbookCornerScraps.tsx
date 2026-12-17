import React from 'react';

export type ScrapVariant =
  | 'hero'
  | 'journey'
  | 'collections'
  | 'provenance'
  | 'catalogue'
  | 'making'
  | 'film'
  | 'family'
  | 'archive'
  | 'footer'
  | 'modal';

interface CornerPalette {
  topLeft: [string, string, string];
  topRight: [string, string, string];
  bottomLeft: [string, string, string];
  bottomRight: [string, string, string];
}

const PALETTES: Record<ScrapVariant, CornerPalette> = {
  hero: {
    topLeft: ['#D6C6AE', '#E7D9C3', '#F3EBDD'],
    topRight: ['#899477', '#E7D9C3', '#C9B79C'],
    bottomLeft: ['#E7D9C3', '#A65F4F', '#F3EBDD'],
    bottomRight: ['#DFC5B8', '#C5A177', '#899477'],
  },
  journey: {
    topLeft: ['#A65F4F', '#E7D9C3', '#C9B79C'],
    topRight: ['#C9B79C', '#899477', '#F3EBDD'],
    bottomLeft: ['#899477', '#DFC5B8', '#E7D9C3'],
    bottomRight: ['#C5A177', '#A65F4F', '#F3EBDD'],
  },
  collections: {
    topLeft: ['#899477', '#D6C6AE', '#F3EBDD'],
    topRight: ['#DFC5B8', '#A65F4F', '#E7D9C3'],
    bottomLeft: ['#C9B79C', '#F3EBDD', '#DFC5B8'],
    bottomRight: ['#A65F4F', '#899477', '#E7D9C3'],
  },
  provenance: {
    topLeft: ['#C5A177', '#E7D9C3', '#A65F4F'],
    topRight: ['#DFC5B8', '#C9B79C', '#F3EBDD'],
    bottomLeft: ['#899477', '#E7D9C3', '#C5A177'],
    bottomRight: ['#E7D9C3', '#A65F4F', '#DFC5B8'],
  },
  catalogue: {
    topLeft: ['#C9B79C', '#F3EBDD', '#899477'],
    topRight: ['#A65F4F', '#E7D9C3', '#DFC5B8'],
    bottomLeft: ['#DFC5B8', '#899477', '#F3EBDD'],
    bottomRight: ['#C5A177', '#E7D9C3', '#A65F4F'],
  },
  making: {
    topLeft: ['#899477', '#E7D9C3', '#C5A177'],
    topRight: ['#C9B79C', '#DFC5B8', '#F3EBDD'],
    bottomLeft: ['#A65F4F', '#E7D9C3', '#899477'],
    bottomRight: ['#DFC5B8', '#C9B79C', '#F3EBDD'],
  },
  film: {
    topLeft: ['#DFC5B8', '#C9B79C', '#F3EBDD'],
    topRight: ['#899477', '#E7D9C3', '#A65F4F'],
    bottomLeft: ['#C9B79C', '#899477', '#E7D9C3'],
    bottomRight: ['#A65F4F', '#DFC5B8', '#E7D9C3'],
  },
  family: {
    topLeft: ['#DFC5B8', '#F3EBDD', '#899477'],
    topRight: ['#C5A177', '#DFC5B8', '#E7D9C3'],
    bottomLeft: ['#899477', '#C9B79C', '#F3EBDD'],
    bottomRight: ['#A65F4F', '#E7D9C3', '#DFC5B8'],
  },
  archive: {
    topLeft: ['#C5A177', '#E7D9C3', '#899477'],
    topRight: ['#899477', '#C9B79C', '#F3EBDD'],
    bottomLeft: ['#DFC5B8', '#C5A177', '#E7D9C3'],
    bottomRight: ['#A65F4F', '#E7D9C3', '#C9B79C'],
  },
  footer: {
    topLeft: ['#F3EBDD', '#C9B79C', '#DFC5B8'],
    topRight: ['#899477', '#E7D9C3', '#C9B79C'],
    bottomLeft: ['#DFC5B8', '#A65F4F', '#E7D9C3'],
    bottomRight: ['#C9B79C', '#899477', '#F3EBDD'],
  },
  modal: {
    topLeft: ['#C9B79C', '#DFC5B8', '#F3EBDD'],
    topRight: ['#899477', '#E7D9C3', '#A65F4F'],
    bottomLeft: ['#DFC5B8', '#C9B79C', '#E7D9C3'],
    bottomRight: ['#A65F4F', '#899477', '#F3EBDD'],
  },
};

interface ScrapCornerSvgProps {
  colors: [string, string, string];
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  sizeClass?: string;
}

const BACK_SCRAP =
  'M 0 0 L 106 0 L 98 6 L 91 12 L 82 22 L 75 28 L 66 39 L 58 46 L 47 58 L 38 66 L 29 77 L 20 84 L 11 95 L 0 104 Z';
const MID_SCRAP =
  'M 0 0 L 82 0 L 79 9 L 69 17 L 63 26 L 54 33 L 45 45 L 36 52 L 26 64 L 18 71 L 8 81 L 0 88 Z';
const FRONT_SCRAP =
  'M 0 0 L 56 0 L 51 8 L 44 15 L 37 25 L 29 32 L 22 41 L 14 48 L 6 57 L 0 62 Z';
const FOLD_FLAP = 'M 52 14 L 68 18 L 56 31 Z';

/**
 * Renders 3 overlapping, deckle-edged triangular paper cutouts using lightweight vector paths
 * (zero SVG <filter> passes for 60fps scroll).
 */
const CornerTriangleCluster: React.FC<ScrapCornerSvgProps> = ({
  colors,
  position,
  sizeClass = 'w-14 h-14 sm:w-20 sm:h-20 lg:w-24 lg:h-24',
}) => {
  const transformByCorner: Record<ScrapCornerSvgProps['position'], string> = {
    'top-left': 'top-0 left-0',
    'top-right': 'top-0 right-0 scale-x-[-1]',
    'bottom-left': 'bottom-0 left-0 scale-y-[-1]',
    'bottom-right': 'bottom-0 right-0 scale-x-[-1] scale-y-[-1]',
  };

  return (
    <div
      className={`pointer-events-none select-none absolute ${transformByCorner[position]} ${sizeClass} z-10 overflow-visible`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible" fill="none">
        {/* Layer 1: Back scrap + vector shadow */}
        <g transform="rotate(-1.5 0 0)">
          <path d={BACK_SCRAP} fill="#3B261A" fillOpacity="0.11" transform="translate(1.8 2.6)" />
          <path d={BACK_SCRAP} fill={colors[0]} stroke="#5C4131" strokeOpacity="0.18" strokeWidth="0.8" />
        </g>

        {/* Layer 2: Middle scrap + folded corner crease */}
        <g transform="translate(0, 2) rotate(3.2 0 0)">
          <path d={MID_SCRAP} fill="#3B261A" fillOpacity="0.11" transform="translate(1.5 2.2)" />
          <path d={MID_SCRAP} fill={colors[1]} stroke="#5C4131" strokeOpacity="0.2" strokeWidth="0.8" />
          <path d={FOLD_FLAP} fill="#FAF6EE" fillOpacity="0.58" stroke="#6E4E39" strokeOpacity="0.22" strokeWidth="0.65" />
        </g>

        {/* Layer 3: Foreground accent scrap */}
        <g transform="rotate(-2.4 0 0)">
          <path d={FRONT_SCRAP} fill="#3B261A" fillOpacity="0.12" transform="translate(1.2 1.8)" />
          <path d={FRONT_SCRAP} fill={colors[2]} stroke="#5C4131" strokeOpacity="0.22" strokeWidth="0.75" />
        </g>
      </svg>
    </div>
  );
};

interface ScrapbookCornerScrapsProps {
  variant: ScrapVariant;
  compact?: boolean;
}

export const ScrapbookCornerScraps: React.FC<ScrapbookCornerScrapsProps> = React.memo(({
  variant,
  compact = false,
}) => {
  const palette = PALETTES[variant];

  const sizeTL = compact
    ? 'w-7 h-7 sm:w-14 sm:h-14'
    : 'w-9 h-9 sm:w-18 sm:h-18 lg:w-24 lg:h-24';
  const sizeTR = compact
    ? 'w-7 h-7 sm:w-12 sm:h-12'
    : 'w-8 h-8 sm:w-16 sm:h-16 lg:w-20 lg:h-20';
  const sizeBL = compact
    ? 'w-7 h-7 sm:w-12 sm:h-12'
    : 'w-8 h-8 sm:w-16 sm:h-16 lg:w-22 lg:h-22';
  const sizeBR = compact
    ? 'w-7 h-7 sm:w-14 sm:h-14'
    : 'w-9 h-9 sm:w-18 sm:h-18 lg:w-24 lg:h-24';

  return (
    <>
      <CornerTriangleCluster colors={palette.topLeft} position="top-left" sizeClass={sizeTL} />
      <CornerTriangleCluster colors={palette.topRight} position="top-right" sizeClass={sizeTR} />
      <CornerTriangleCluster colors={palette.bottomLeft} position="bottom-left" sizeClass={sizeBL} />
      <CornerTriangleCluster colors={palette.bottomRight} position="bottom-right" sizeClass={sizeBR} />
    </>
  );
});
