// The site logo redrawn as an SVG, so the gear can turn while the planet stays still.
const TEETH = 16;

const tooth = "M-27 -172 L-17 -207 L17 -207 L27 -172 Z";

const Gear = ({ className }) => (
  <svg viewBox="-215 -215 430 430" className={className} aria-hidden="true">
    <g className="gear-teeth" fill="#06222e">
      {Array.from({ length: TEETH }, (_, i) => (
        <path key={i} d={tooth} transform={`rotate(${(i * 360) / TEETH})`} />
      ))}
      <path
        fillRule="evenodd"
        d="M0 -178 A178 178 0 1 1 0 178 A178 178 0 1 1 0 -178 Z M0 -140 A140 140 0 1 0 0 140 A140 140 0 1 0 0 -140 Z"
      />
    </g>
    <circle r="129" fill="none" stroke="#06222e" strokeWidth="5" />

    <g transform="rotate(-21)">
      {/* far side of the ring */}
      <path d="M-196 0 A196 34 0 0 1 196 0" fill="none" stroke="#36b9dc" strokeWidth="30" />
      <path d="M-196 0 A196 34 0 0 1 196 0" fill="none" stroke="#fff" strokeWidth="15" />
      <circle r="90" fill="#fff" />
      <g fill="#36b9dc">
        <ellipse cx="-3" cy="-62" rx="25" ry="17" />
        <ellipse cx="60" cy="-38" rx="14" ry="19" />
        <ellipse cx="-50" cy="-24" rx="18" ry="20" />
        <circle cx="22" cy="-18" r="10" />
        <circle cx="-2" cy="-4" r="6" />
        <ellipse cx="18" cy="68" rx="24" ry="13" />
      </g>
      {/* near side of the ring */}
      <path d="M-196 0 A196 34 0 0 0 196 0" fill="none" stroke="#36b9dc" strokeWidth="30" />
      <path d="M-197 -1 A196 34 0 0 0 197 -1" fill="none" stroke="#fff" strokeWidth="15" />
    </g>
  </svg>
);

export default Gear;
