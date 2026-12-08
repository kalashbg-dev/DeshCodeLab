import type { ReactNode } from 'react';
import type { ServiceId } from '@/lib/services';
import { boxCorners, fitProjection, planOutline, slabOf } from './iso-kit';
import { Solid } from './react/draw';
import { BENCH_VIEW } from './bench-view';
import './iso.css';

// x, y, z, width, depth, height, and an optional opening drawn on the top face.
type Prism = [number, number, number, number, number, number, number?];

// Each list is in painter's order: farther and lower prisms first.
function figure(prisms: Prism[]) {
  const P = fitProjection(
    prisms.flatMap(([x, y, z, w, d, h]) => boxCorners({ x, y, w, d, r: 0 }, z, z + h)),
    BENCH_VIEW.width,
    BENCH_VIEW.height,
    { pad: 16 }
  );
  return prisms.map(([x, y, z, w, d, h, inset], i) => (
    <g key={i}>
      <Solid paths={slabOf({ x, y, w, d, r: 0 }, z, h, P, 0)} />
      {inset ? (
        <path
          className="iso-line"
          d={planOutline({ x: x + inset, y: y + inset, w: w - 2 * inset, d: d - 2 * inset, r: 0 }, z + h, P, 0)}
        />
      ) : null}
    </g>
  ));
}

const four = [0, 1, 2, 3];

export const SERVICE_ART: Record<ServiceId, ReactNode> = {
  // Fig. 2: filter plates and the page block above them.
  seo: figure([...four.map((i): Prism => [0, 0, i * 13, 44, 44, 2, 12]), [14, 14, 56, 16, 16, 4]]),
  // Fig. 3: tray of sample wells, all the same height so no value is implied.
  data: figure([[0, 0, 0, 100, 28, 4], ...four.map((i): Prism => [4 + i * 24, 4, 4, 20, 20, 4, 4])]),
  // Fig. 4: exploded layers.
  web: figure(
    four.flatMap((i): Prism[] => [
      [0, 0, i * 17, 60, 36, 3],
      [6 + i * 9, 6, i * 17 + 3, 18, 24, 2],
    ])
  ),
  // Fig. 5: belt with four arm stations (one post each keeps the SVG under 8 KB).
  assistance: figure([
    [0, 0, 0, 124, 22, 4],
    ...four.flatMap((i): Prism[] => [
      [12 + i * 30, 1, 4, 4, 3, 14],
      [12 + i * 30, 1, 18, 4, 16, 3],
    ]),
  ]),
};
