import { boxCorners, fitProjection, slabOf } from './iso-kit';
import { Solid } from './react/draw';
import { BENCH_VIEW } from './bench-view';

// Fit to the base plate and the tallest parts only, so no empty air is framed.
const BOUNDS = [
  ...boxCorners({ x: 0, y: 0, w: 124, d: 44, r: 0 }, 0, 4),
  ...boxCorners({ x: 8, y: 8, w: 26, d: 29, r: 0 }, 4, 13),
  ...boxCorners({ x: 97, y: 9, w: 4, d: 26, r: 0 }, 7, 37),
];
const P = fitProjection(BOUNDS, BENCH_VIEW.width, BENCH_VIEW.height, { pad: 20 });

const box = (x: number, y: number, w: number, d: number, z: number, h: number) =>
  slabOf({ x, y, w, d, r: 0 }, z, h, P, 0);

// Each list is in painter's order: farther prisms first.
const BASE = [box(0, 0, 124, 44, 0, 4), box(12, 18, 98, 8, 4, 2)];
const STATIONS = {
  data: [8, 19, 30].map((y) => box(8, y, 26, 7, 4, 9)),
  web: [box(48, 9, 26, 26, 4, 20), box(54, 15, 14, 14, 24, 5)],
  seo: [box(92, 8, 16, 28, 4, 3), box(97, 9, 4, 26, 7, 30)],
};

export default function BenchArt() {
  return (
    <>
      {BASE.map((paths, i) => (
        <Solid key={i} paths={paths} />
      ))}
      {Object.entries(STATIONS).map(([station, prisms]) => (
        <g key={station} data-station={station}>
          {prisms.map((paths, i) => (
            <Solid key={i} paths={paths} />
          ))}
        </g>
      ))}
    </>
  );
}
