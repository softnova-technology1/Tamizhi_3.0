import React from 'react';

/**
 * Richly shaded antique SVG objects placed at the four corners of each parchment card.
 */
export function AncientObject({ type, className }) {
  switch (type) {
    /* ---------------- 01 HISTORY ---------------- */
    case 'book':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="bkCover" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6d3219" />
              <stop offset="100%" stopColor="#351408" />
            </linearGradient>
            <linearGradient id="bkPage" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff3d6" />
              <stop offset="100%" stopColor="#d4ab72" />
            </linearGradient>
          </defs>
          <g transform="rotate(-14 32 32)">
            <path d="M8 18 L30 14 L32 48 L10 52 Z" fill="url(#bkCover)" />
            <path d="M56 18 L34 14 L32 48 L54 52 Z" fill="url(#bkCover)" />
            <path d="M11 16 Q21 12 31 16 L31 46 Q21 42 11 46 Z" fill="url(#bkPage)" stroke="#8b5328" strokeWidth="1.2" />
            <path d="M53 16 Q43 12 33 16 L33 46 Q43 42 53 46 Z" fill="url(#bkPage)" stroke="#8b5328" strokeWidth="1.2" />
            <path d="M15 23 H27 M15 29 H27 M15 35 H24 M37 23 H49 M37 29 H49 M37 35 H46" stroke="#6b3e1b" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
            <path d="M29 46 L26 57 L30 54 L33 58 L33 46 Z" fill="#a82c24" />
          </g>
        </svg>
      );

    case 'quill':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="qFeather" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff6e0" />
              <stop offset="100%" stopColor="#c79556" />
            </linearGradient>
          </defs>
          <path d="M20 42 H36 L34 56 H22 Z" fill="#3a2012" stroke="#b88446" strokeWidth="1.5" />
          <ellipse cx="28" cy="42" rx="7" ry="2.5" fill="#5c331c" stroke="#d4a259" strokeWidth="1.2" />
          <path d="M28 42 C34 26 45 14 55 8 C52 22 44 33 31 39 Z" fill="url(#qFeather)" stroke="#7a4c24" strokeWidth="1.2" />
          <path d="M27 43 L52 10" stroke="#693b18" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'scroll':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <g transform="rotate(-22 32 32)">
            <rect x="12" y="20" width="40" height="24" rx="4" fill="#e8c78e" stroke="#6e3d19" strokeWidth="1.6" />
            <ellipse cx="14" cy="32" rx="4" ry="12" fill="#c79654" stroke="#5a2e10" strokeWidth="1.5" />
            <ellipse cx="50" cy="32" rx="4" ry="12" fill="#c79654" stroke="#5a2e10" strokeWidth="1.5" />
            <rect x="29" y="19" width="6" height="26" fill="#9c2b23" />
            <circle cx="32" cy="32" r="5" fill="#c4382d" stroke="#f0be6e" strokeWidth="1.2" />
          </g>
        </svg>
      );

    case 'clock':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="24" fill="#e6c896" stroke="#4d2610" strokeWidth="3.5" />
          <circle cx="32" cy="32" r="20" fill="none" stroke="#8c5828" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="32" cy="32" r="14" fill="none" stroke="#6e3f19" strokeWidth="1" />
          <path d="M32 14 V18 M32 46 V50 M14 32 H18 M46 32 H50 M19 19 L22 22 M42 42 L45 45 M45 19 L42 22 M22 42 L19 45" stroke="#3b1b0a" strokeWidth="2" strokeLinecap="round" />
          <path d="M32 32 L32 20 M32 32 L41 32" stroke="#240f05" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="32" cy="32" r="2.8" fill="#6e2918" />
        </svg>
      );

    /* ---------------- 02 KINGS ---------------- */
    case 'crown':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="crGold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffe18c" />
              <stop offset="100%" stopColor="#9c6214" />
            </linearGradient>
          </defs>
          <path d="M10 46 L14 20 L25 32 L32 14 L39 32 L50 20 L54 46 Z" fill="url(#crGold)" stroke="#4f2b09" strokeWidth="1.8" strokeLinejoin="round" />
          <rect x="10" y="45" width="44" height="7" rx="2" fill="#824d0e" stroke="#4f2b09" strokeWidth="1.5" />
          <circle cx="32" cy="14" r="3" fill="#c9302c" />
          <circle cx="14" cy="20" r="2.5" fill="#2c7a7b" />
          <circle cx="50" cy="20" r="2.5" fill="#2c7a7b" />
          <circle cx="32" cy="48.5" r="2.2" fill="#ffd97d" />
        </svg>
      );

    case 'swords':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M14 50 L48 12 L52 12 L52 16 L18 50 Z" fill="#d9d2c5" stroke="#4a3728" strokeWidth="1.5" />
          <path d="M50 50 L16 12 L12 12 L12 16 L46 50 Z" fill="#c7bfb0" stroke="#4a3728" strokeWidth="1.5" />
          <path d="M13 43 L21 51 M43 51 L51 43" stroke="#9e661c" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="12" cy="52" r="3" fill="#c48a2b" stroke="#4a280a" strokeWidth="1.2" />
          <circle cx="52" cy="52" r="3" fill="#c48a2b" stroke="#4a280a" strokeWidth="1.2" />
        </svg>
      );

    case 'scepter':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <g transform="rotate(28 32 32)">
            <rect x="29" y="18" width="6" height="38" rx="3" fill="#c98f32" stroke="#4d2b0a" strokeWidth="1.5" />
            <circle cx="32" cy="14" r="8" fill="#ffd97d" stroke="#5c330c" strokeWidth="1.8" />
            <circle cx="32" cy="14" r="3.5" fill="#a82c24" />
            <rect x="26" y="24" width="12" height="4" rx="1.5" fill="#8c5412" />
          </g>
        </svg>
      );

    case 'shield':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M14 14 H50 V32 C50 45 32 54 32 54 C32 54 14 45 14 32 Z" fill="#8c3221" stroke="#d9a145" strokeWidth="3" />
          <path d="M32 18 V49 M18 31 H46" stroke="#e5b869" strokeWidth="2" opacity="0.85" />
          <circle cx="32" cy="31" r="6" fill="#e5b869" stroke="#4d260b" strokeWidth="1.5" />
        </svg>
      );

    /* ---------------- 03 CULTURE ---------------- */
    case 'veena':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <g transform="rotate(-35 32 32)">
            <circle cx="20" cy="40" r="12" fill="#8c3d18" stroke="#3d1706" strokeWidth="1.8" />
            <circle cx="20" cy="40" r="6" fill="#d9a760" />
            <rect x="26" y="24" width="24" height="6" rx="3" fill="#6b2b10" stroke="#3d1706" strokeWidth="1.4" />
            <circle cx="48" cy="20" r="5" fill="#c98f32" stroke="#3d1706" strokeWidth="1.4" />
            <path d="M20 38 L46 26" stroke="#ffe099" strokeWidth="1.2" />
          </g>
        </svg>
      );

    case 'lamp':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M20 52 H44 L40 46 H24 Z" fill="#b87b1e" stroke="#4d2c08" strokeWidth="1.5" />
          <rect x="29" y="28" width="6" height="18" fill="#d49635" stroke="#4d2c08" strokeWidth="1.3" />
          <path d="M16 26 H48 L42 32 H22 Z" fill="#c98a28" stroke="#4d2c08" strokeWidth="1.5" />
          <path d="M32 10 C36 16 37 21 32 25 C27 21 28 16 32 10 Z" fill="#ff9d2e" stroke="#c93818" strokeWidth="1.2" />
          <path d="M32 15 C34 18 34 21 32 23 C30 21 30 18 32 15 Z" fill="#fff099" />
        </svg>
      );

    case 'drum':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <g transform="rotate(-18 32 32)">
            <path d="M14 24 Q32 16 50 24 L48 42 Q32 48 16 42 Z" fill="#8f401a" stroke="#3b1606" strokeWidth="1.8" />
            <ellipse cx="15" cy="33" rx="4.5" ry="10" fill="#f0d8ab" stroke="#4d250d" strokeWidth="1.5" />
            <ellipse cx="49" cy="33" rx="4.5" ry="10" fill="#f0d8ab" stroke="#4d250d" strokeWidth="1.5" />
            <path d="M18 24 L26 42 L34 22 L42 42 L46 25" fill="none" stroke="#e5be78" strokeWidth="1.6" />
          </g>
        </svg>
      );

    case 'bell':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="13" r="4" fill="#b87b1e" stroke="#4a2a08" strokeWidth="1.5" />
          <path d="M22 22 C22 16 42 16 42 22 L48 44 H16 Z" fill="#d99b38" stroke="#4a2a08" strokeWidth="1.8" />
          <rect x="14" y="43" width="36" height="5" rx="2.5" fill="#9c6414" stroke="#4a2a08" strokeWidth="1.4" />
          <circle cx="32" cy="51" r="4" fill="#6e3f0d" />
        </svg>
      );

    /* ---------------- 04 ARCHITECTURE ---------------- */
    case 'gopuram':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M12 52 L18 38 H46 L52 52 Z" fill="#9e5a2b" stroke="#3d1d09" strokeWidth="1.5" />
          <path d="M18 38 L22 26 H42 L46 38 Z" fill="#b56c36" stroke="#3d1d09" strokeWidth="1.5" />
          <path d="M23 26 L26 16 H38 L41 26 Z" fill="#c97d42" stroke="#3d1d09" strokeWidth="1.5" />
          <rect x="28" y="11" width="8" height="5" fill="#e5b363" stroke="#3d1d09" strokeWidth="1.2" />
          <rect x="28" y="41" width="8" height="11" fill="#3d1d09" />
        </svg>
      );

    case 'pillar':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="18" y="10" width="28" height="7" rx="2" fill="#c79e6b" stroke="#4d2e14" strokeWidth="1.5" />
          <rect x="23" y="17" width="18" height="30" fill="#d9b584" stroke="#4d2e14" strokeWidth="1.5" />
          <path d="M28 17 V47 M36 17 V47" stroke="#8c6239" strokeWidth="1.4" />
          <rect x="16" y="47" width="32" height="7" rx="2" fill="#b58954" stroke="#4d2e14" strokeWidth="1.5" />
        </svg>
      );

    case 'chisel':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <g transform="rotate(-30 32 32)">
            <rect x="27" y="12" width="10" height="18" rx="3" fill="#7a3e1d" stroke="#361808" strokeWidth="1.5" />
            <path d="M29 30 H35 L36 48 L32 54 L28 48 Z" fill="#c4bdb1" stroke="#3b352e" strokeWidth="1.5" />
          </g>
        </svg>
      );

    case 'divider':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="14" r="5" fill="#d49c3d" stroke="#4d2d0c" strokeWidth="1.6" />
          <path d="M29 18 L18 52 L22 52 L32 22 L42 52 L46 52 L35 18 Z" fill="#b87c24" stroke="#4d2d0c" strokeWidth="1.5" />
          <path d="M21 36 Q32 41 43 36" fill="none" stroke="#4d2d0c" strokeWidth="1.8" />
        </svg>
      );

    /* ---------------- 05 HISTORICAL PLACE ---------------- */
    case 'compass':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="34" r="21" fill="#f0d9a8" stroke="#7a4c1b" strokeWidth="3.5" />
          <circle cx="32" cy="10" r="3.5" fill="none" stroke="#7a4c1b" strokeWidth="2" />
          <polygon points="32,18 37,34 32,31 27,34" fill="#a82c24" />
          <polygon points="32,50 37,34 32,37 27,34" fill="#3a281c" />
          <circle cx="32" cy="34" r="3" fill="#d49b38" />
        </svg>
      );

    case 'lantern':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M26 14 H38 L42 22 H22 Z" fill="#4a2c18" stroke="#c9933b" strokeWidth="1.4" />
          <rect x="23" y="22" width="18" height="22" rx="3" fill="#ffcf70" stroke="#4a2c18" strokeWidth="2" />
          <path d="M32 22 V44 M23 33 H41" stroke="#4a2c18" strokeWidth="1.4" />
          <path d="M20 44 H44 L40 50 H24 Z" fill="#4a2c18" stroke="#c9933b" strokeWidth="1.4" />
        </svg>
      );

    case 'map':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M10 18 L24 14 L40 20 L54 15 V46 L40 50 L24 44 L10 49 Z" fill="#ebd09e" stroke="#6b3d18" strokeWidth="1.8" />
          <path d="M24 14 V44 M40 20 V50" stroke="#b38249" strokeWidth="1.2" />
          <path d="M17 34 Q28 24 36 35 T48 28" fill="none" stroke="#9e2b23" strokeWidth="1.8" strokeDasharray="3 3" />
          <path d="M44 24 L49 29 M49 24 L44 29" stroke="#9e2b23" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'arch':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M12 52 V24 C12 13 52 13 52 24 V52 H40 V30 C40 24 24 24 24 30 V52 Z" fill="#b88450" stroke="#45240d" strokeWidth="1.8" />
          <rect x="8" y="49" width="48" height="5" fill="#7a4c25" stroke="#45240d" strokeWidth="1.4" />
        </svg>
      );

    /* ---------------- 06 EXCAVATION ---------------- */
    case 'urn':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M24 14 H40 L38 20 C46 25 48 38 40 50 H24 C16 38 18 25 26 20 Z" fill="#b85a32" stroke="#4a1e0c" strokeWidth="1.8" />
          <ellipse cx="32" cy="14" rx="9" ry="3" fill="#8c3d1e" stroke="#4a1e0c" strokeWidth="1.5" />
          <path d="M22 30 Q32 34 42 30 M22 38 Q32 42 42 38" fill="none" stroke="#f0c78e" strokeWidth="1.4" />
        </svg>
      );

    case 'coins':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="26" cy="28" r="13" fill="#d9a441" stroke="#59360c" strokeWidth="1.8" />
          <circle cx="26" cy="28" r="8" fill="none" stroke="#855214" strokeWidth="1.2" />
          <circle cx="38" cy="38" r="13" fill="#f0c15a" stroke="#59360c" strokeWidth="1.8" />
          <rect x="34" y="34" width="8" height="8" fill="none" stroke="#75460e" strokeWidth="1.5" />
        </svg>
      );

    case 'trowel':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <g transform="rotate(35 32 32)">
            <rect x="29" y="10" width="6" height="16" rx="2.5" fill="#7a3e1d" stroke="#361808" strokeWidth="1.5" />
            <path d="M22 28 H42 L32 54 Z" fill="#c7bfb1" stroke="#3b352e" strokeWidth="1.6" strokeLinejoin="round" />
          </g>
        </svg>
      );

    case 'tablet':
    default:
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M16 14 Q32 10 48 14 L50 50 Q32 54 14 50 Z" fill="#9c8a72" stroke="#3d3224" strokeWidth="1.8" />
          <path d="M22 24 H42 M22 32 H40 M22 40 H36" stroke="#453726" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}
