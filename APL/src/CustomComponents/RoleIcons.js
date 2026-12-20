import React from 'react';

/*
 * Small illustrated icons for the four player roles.
 * Pure inline SVG (no image files to load), so they stay sharp at any size.
 * role: "Batsman" | "Bowler" | "AllRounder" | "Wk"   (same codes the backend uses)
 */

function Bat({ x = 0, y = 0, scale = 1, rotate = 38 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) rotate(${rotate} 32 32)`}>
      <rect x="27" y="3" width="12" height="36" rx="5" fill="#E0A94B" stroke="#8A5A16" strokeWidth="1.6" />
      <path d="M33 8 V34" stroke="#B9822B" strokeWidth="1.4" strokeLinecap="round" />
      <rect x="30.5" y="38" width="5" height="14" rx="2" fill="#8A5A16" />
      <rect x="29.5" y="50" width="7" height="8" rx="3" fill="#0B3552" />
    </g>
  );
}

function Ball({ cx = 32, cy = 32, r = 16 }) {
  const k = r / 16;
  return (
    <g transform={`translate(${cx - 32 * k} ${cy - 32 * k}) scale(${k})`}>
      <circle cx="32" cy="32" r="16" fill="#D32F2F" stroke="#8E1B1B" strokeWidth="1.6" />
      <path d="M21 21 C29 28 29 36 21 43" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M43 21 C35 28 35 36 43 43" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M24 24 l2.5 -1.6 M26.3 29.4 l3 -0.8 M26.3 34.6 l3 0.8 M24 40 l2.5 1.6 M40 24 l-2.5 -1.6 M37.7 29.4 l-3 -0.8 M37.7 34.6 l-3 0.8 M40 40 l-2.5 1.6"
        stroke="#fff" strokeWidth="1.3" strokeLinecap="round" />
    </g>
  );
}

function Gloves() {
  return (
    <g>
      {/* thumb */}
      <rect x="6" y="30" width="10" height="22" rx="5" fill="#F28C28" stroke="#A85A0E" strokeWidth="1.5" transform="rotate(-24 11 41)" />
      {/* fingers */}
      <rect x="16" y="15" width="9" height="28" rx="4.5" fill="#F28C28" stroke="#A85A0E" strokeWidth="1.5" />
      <rect x="25.5" y="10" width="9" height="33" rx="4.5" fill="#F28C28" stroke="#A85A0E" strokeWidth="1.5" />
      <rect x="35" y="12" width="9" height="31" rx="4.5" fill="#F28C28" stroke="#A85A0E" strokeWidth="1.5" />
      <rect x="44.5" y="19" width="8.5" height="24" rx="4.25" fill="#F28C28" stroke="#A85A0E" strokeWidth="1.5" />
      {/* palm + grip pad */}
      <rect x="16" y="32" width="37" height="20" rx="9" fill="#F28C28" stroke="#A85A0E" strokeWidth="1.5" />
      <path d="M22 38 H47 M22 43 H47" stroke="#FFD7A8" strokeWidth="1.6" strokeLinecap="round" />
      {/* cuff */}
      <rect x="17" y="50" width="35" height="9" rx="3" fill="#0B3552" />
    </g>
  );
}

export default function RoleIcon(props) {
  const size = props.size || 44;
  const role = (props.role || "").toUpperCase();
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label={props.label || props.role} focusable="false">
      {role === "BATSMAN" && <Bat x={0} y={0} scale={1} rotate={36} />}
      {role === "BOWLER" && (
        <g>
          <path d="M6 22 H20 M2 32 H18 M6 42 H20" stroke="#7FB8D6" strokeWidth="3" strokeLinecap="round" />
          <Ball cx={40} cy={32} r={19} />
        </g>
      )}
      {role === "ALLROUNDER" && (
        <g>
          <Bat x={-6} y={-2} scale={0.95} rotate={30} />
          <Ball cx={46} cy={44} r={12} />
        </g>
      )}
      {(role === "WK" || role === "WICKETKEEPER") && <Gloves />}
    </svg>
  );
}
