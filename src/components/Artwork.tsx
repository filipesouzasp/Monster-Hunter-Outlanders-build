import React from 'react';
import {
  ELEMENT_COLORS,
  type BuddyData,
  type BuddySpecies,
  type CharacterData,
  type ElementType,
  type ItemData,
} from '../data/types';

export function ElementGlyph({
  element,
  color,
  className = 'w-6 h-6',
}: {
  element: ElementType;
  color: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      {element === 'Fogo' && (
        <path
          d="M32 10c4 9 13 13 13 24 0 8.5-5.8 14-13 14s-13-5.5-13-14c0-5 2.5-9.5 5-12.5 0 4 2 6.5 4 7.5-1-6 1.5-12.5 4-19Z"
          fill={color}
          fillOpacity="0.22"
          stroke={color}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
      )}
      {element === 'Água' && (
        <path
          d="M32 12c6.5 9.5 13 17.5 13 24a13 13 0 0 1-26 0c0-6.5 6.5-14.5 13-24Z"
          fill={color}
          fillOpacity="0.22"
          stroke={color}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
      )}
      {element === 'Raio' && (
        <path
          d="M36 10 19 34h12l-4 20 18-26H33l3-18Z"
          fill={color}
          fillOpacity="0.22"
          stroke={color}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
      )}
      {element === 'Gelo' && (
        <g stroke={color} strokeWidth="2.6" strokeLinecap="round" fill="none">
          <path d="M32 11v42M14 21.5l36 21M50 21.5l-36 21" />
          <path d="M32 19 25 23v8l7 4 7-4v-8l-7-4Z" fill={color} fillOpacity="0.22" />
        </g>
      )}
      {element === 'Dragão' && (
        <path
          d="M32 12 45 25l-5 23-8 6-8-6-5-23L32 12Zm0 10-6 8 6 13 6-13-6-8Z"
          fill={color}
          fillOpacity="0.24"
          stroke={color}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
      )}
      {element === 'Flex' && (
        <path
          d="M32 12 48 32 32 52 16 32 32 12Z"
          fill={color}
          fillOpacity="0.2"
          stroke={color}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

export const CharacterCrest: React.FC<{
  character: CharacterData;
  compact?: boolean;
  className?: string;
}> = ({ character, compact = false, className = '' }) => {
  const palette = ELEMENT_COLORS[character.element];

  if (compact) {
    return (
      <div
        className={`relative flex items-center justify-center bg-gradient-to-br ${palette.bg} border border-white/10 overflow-hidden select-none ${className}`}
      >
        <ElementGlyph element={character.element} color={palette.hex} className="w-[62%] h-[62%]" />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center bg-gradient-to-br ${palette.bg} overflow-hidden select-none p-4 ${className}`}
    >
      <div
        aria-hidden="true"
        className="w-16 h-16 rounded-full border border-white/15 flex items-center justify-center bg-black/20"
      >
        <ElementGlyph element={character.element} color={palette.hex} className="w-10 h-10" />
      </div>
      <span className="mt-3 font-display text-xl font-bold tracking-wide text-[#f2eee7] text-center leading-tight">
        {character.name}
      </span>
      <span className="mt-1 text-[11px] text-[#c7c1b7] tracking-wide px-2 text-center truncate max-w-full">
        {character.weapon}
      </span>
    </div>
  );
};

// Backwards-compatible alias that NEVER renders fake/copyrighted photos
export const CharacterPortrait: React.FC<{
  character: CharacterData;
  className?: string;
  compact?: boolean;
}> = ({ character, className = '', compact = false }) => (
  <CharacterCrest character={character} compact={compact} className={className} />
);

export const BuddyCrest: React.FC<{
  buddy: BuddyData | { name: string; species: BuddySpecies; element?: ElementType };
  size?: 'sm' | 'md';
}> = ({ buddy, size = 'md' }) => {
  const palette = ELEMENT_COLORS[buddy.element ?? 'Flex'];
  const dims = size === 'sm' ? 'w-10 h-10' : 'w-12 h-12';

  const renderGlyph = () => {
    switch (buddy.species) {
      case 'Palico':
        return (
          <path
            d="M18 22 22 12l8 8h4l8-8 4 10c2 4 3 9 2 14-1 9-8 16-16 16s-15-7-16-16c-1-5 0-10 2-14Z"
            fill={palette.hex}
            fillOpacity="0.22"
            stroke={palette.hex}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        );
      case 'Rutaco':
        return (
          <g stroke={palette.hex} strokeWidth="2.5" strokeLinejoin="round">
            <circle cx="32" cy="34" r="14" fill={palette.hex} fillOpacity="0.2" />
            <circle cx="17" cy="27" r="5" fill={palette.hex} fillOpacity="0.16" />
            <circle cx="47" cy="27" r="5" fill={palette.hex} fillOpacity="0.16" />
          </g>
        );
      case 'Trillan':
        return (
          <path
            d="M14 36c6-12 16-18 28-18-2 8-5 13-11 17 6 0 11-1 17-4-4 12-13 18-26 18-4 0-7-1-9-3 4-3 6-6 1-10Z"
            fill={palette.hex}
            fillOpacity="0.22"
            stroke={palette.hex}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        );
    }
  };

  return (
    <div
      className={`${dims} shrink-0 rounded-lg bg-gradient-to-br ${palette.bg} border border-black/10 dark:border-white/[0.12] flex items-center justify-center`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="w-[72%] h-[72%]">
        {renderGlyph()}
      </svg>
    </div>
  );
};

export const ItemEmblem: React.FC<{
  item: ItemData;
  size?: 'sm' | 'md' | 'lg';
}> = ({ item, size = 'md' }) => {
  const palette = ELEMENT_COLORS[item.element ?? 'Flex'];
  const dims =
    size === 'sm' ? 'w-10 h-10' : size === 'lg' ? 'w-16 h-16' : 'w-12 h-12';

  const strokeColor =
    item.rarity === 'Superior'
      ? '#f0b65e'
      : item.rarity === 'Épico'
      ? palette.hex
      : '#b5b0a6';

  const renderShape = () => {
    switch (item.emblemKind) {
      case 'armor':
        return (
          <path
            d="M20 14h24l8 8-6 10-4-4v22H22V28l-4 4-6-10 8-8Zm6 6c1.5 4 10.5 4 12 0"
            fill={strokeColor}
            fillOpacity="0.16"
            stroke={strokeColor}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
        );
      case 'greatsword':
        return (
          <path
            d="M46 12 52 18 28 42l4 4-4 4-6-6-6 6-4-4 6-6-6-6 4-4 4 4 24-20Z"
            fill={strokeColor}
            fillOpacity="0.2"
            stroke={strokeColor}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        );
      case 'longsword':
        return (
          <g stroke={strokeColor} strokeWidth="2.6" strokeLinecap="round" fill="none">
            <path d="M16 48 48 12" />
            <path d="M21 37l8 8M14 50l6-6" strokeOpacity="0.7" />
          </g>
        );
      case 'dualblades':
        return (
          <g stroke={strokeColor} strokeWidth="2.6" strokeLinecap="round">
            <path d="M16 48 42 14m-26 0 26 34" />
            <path d="M22 48 48 18" strokeOpacity="0.6" />
          </g>
        );
      case 'chargeblade':
        return (
          <g stroke={strokeColor} strokeWidth="2.5" strokeLinejoin="round">
            <path d="M32 10 46 22v14L32 52 18 36V22L32 10Z" fill={strokeColor} fillOpacity="0.16" />
            <path d="M32 14v38M22 28h20" />
          </g>
        );
      case 'hammer':
        return (
          <g stroke={strokeColor} strokeWidth="2.6" strokeLinejoin="round">
            <rect x="18" y="14" width="28" height="16" rx="3" fill={strokeColor} fillOpacity="0.22" />
            <path d="M32 30v22" strokeLinecap="round" />
          </g>
        );
      case 'lance':
        return (
          <g stroke={strokeColor} strokeWidth="2.5" strokeLinejoin="round">
            <path d="M14 50 48 16l-6 2-2-6-26 38Z" fill={strokeColor} fillOpacity="0.18" />
            <path d="M36 28l10 10-8 8-10-10" fill={strokeColor} fillOpacity="0.14" />
          </g>
        );
      case 'bow':
        return (
          <g stroke={strokeColor} strokeWidth="2.5" strokeLinecap="round" fill="none">
            <path d="M22 12c18 12 18 28 0 40" />
            <path d="M22 12v40" strokeOpacity="0.6" />
            <path d="M12 32h38l-6-5m6 5-6 5" />
          </g>
        );
      case 'bowgun':
        return (
          <g stroke={strokeColor} strokeWidth="2.5" strokeLinejoin="round" fill="none">
            <rect x="14" y="25" width="32" height="10" rx="2" fill={strokeColor} fillOpacity="0.16" />
            <path d="M46 28h6v4h-6M24 35l-4 12h6l4-12M19 25v-6h14" />
          </g>
        );
      case 'visage':
        return (
          <g stroke={strokeColor} strokeWidth="2.5" strokeLinejoin="round">
            <rect x="16" y="10" width="32" height="44" rx="4" fill={strokeColor} fillOpacity="0.15" />
            <path d="M32 20l8 12-8 12-8-12 8-12Z" fill={strokeColor} fillOpacity="0.28" />
          </g>
        );
      case 'ink':
        return (
          <path
            d="M32 12c6 10 16 18 16 27a16 16 0 0 1-32 0c0-9 10-17 16-27Zm-5 29c0 3 2 5 5 5"
            fill={strokeColor}
            fillOpacity="0.22"
            stroke={strokeColor}
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
        );
      case 'treasure':
        return (
          <g stroke={strokeColor} strokeWidth="2.5" strokeLinejoin="round">
            <rect x="14" y="24" width="36" height="24" rx="3" fill={strokeColor} fillOpacity="0.18" />
            <path d="M14 31h36M29 28h6v7h-6zM18 24l4-8h20l4 8" />
          </g>
        );
      case 'herb':
        return (
          <path
            d="M32 50V20m0 14c-10 0-16-6-16-16 10 0 16 6 16 16Zm0-6c10 0 16-6 16-16-10 0-16 6-16 16Z"
            fill={strokeColor}
            fillOpacity="0.2"
            stroke={strokeColor}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        );
      case 'bone':
        return (
          <path
            d="M20 44c-4 4-9-1-6-5 4-4-1-9 3-13l17-17c4-4 9 1 13-3 4-3 9 2 5 6-4 4 1 9-3 13L32 42c-4 4-9-1-12 2Z"
            fill={strokeColor}
            fillOpacity="0.18"
            stroke={strokeColor}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        );
      default:
        return (
          <path
            d="M32 12 49 24l-5 24H20l-5-24 17-12Z"
            fill={strokeColor}
            fillOpacity="0.18"
            stroke={strokeColor}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        );
    }
  };

  return (
    <div
      className={`${dims} shrink-0 rounded-lg bg-gradient-to-br ${palette.bg} border border-black/10 dark:border-white/[0.12] flex items-center justify-center`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="w-[70%] h-[70%]">
        {renderShape()}
      </svg>
    </div>
  );
};
