import star from "../assets/STAR_PIXEL.svg";
import heart from "../assets/HEART_PIXEL.svg";

// x/y are % of the bottom strip; size in px
const items = [
  { t: star, x: 6, y: 30, s: 30, r: 0 },
  { t: heart, x: 1, y: 60, s: 38, r: -10 },
  { t: heart, x: 14, y: 22, s: 20, r: 12 },
  { t: star, x: 22, y: 55, s: 56, r: 8 },
  { t: heart, x: 33, y: 40, s: 36, r: -6 },
  { t: heart, x: 56, y: 28, s: 20, r: 6 },
  { t: star, x: 60, y: 72, s: 24, r: 0 },
  { t: star, x: 70, y: 70, s: 48, r: -8 },
  { t: heart, x: 80, y: 62, s: 26, r: 4 },
  { t: star, x: 88, y: 24, s: 34, r: 6 },
  { t: heart, x: 93, y: 58, s: 34, r: -4 },
  { t: heart, x: 96, y: 14, s: 20, r: 10 },
  { t: star, x: 98, y: 48, s: 60, r: 14 },
];

export default function Decorations() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-24 overflow-hidden" aria-hidden="true">
      {items.map((it, i) => (
        <img
          key={i}
          src={it.t}
          alt=""
          className="absolute opacity-40"
          style={{
            left: `${it.x}%`,
            top: `${it.y}%`,
            width: it.s,
            height: it.s,
            transform: `translate(-50%, -50%) rotate(${it.r}deg)`,
          }}
        />
      ))}
    </div>
  );
}