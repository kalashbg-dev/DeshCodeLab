import type { ReactNode } from 'react';
import type { ServiceId } from '@/lib/services';
import { boxCorners, cylinder, fitProjection, sideMatrix, slabOf, topMatrix, type Projection } from './iso-kit';
import { Solid } from './react/draw';
import { SERVICE_VIEW } from './bench-view';
import './iso.css';

type Tone = 'paper' | 'slate' | 'larimar' | 'coral' | 'amber' | 'sage';
// x, y, z, width, depth, height
type Box = [number, number, number, number, number, number];

const fill = (tone: Tone) => `fig-${tone}`;

// `bounds` frames the drawing; `draw` must emit parts in painter's order (farther and lower first).
function figure(bounds: Box[], draw: (kit: ReturnType<typeof kitOf>) => ReactNode) {
  const P = fitProjection(
    bounds.flatMap(([x, y, z, w, d, h]) => boxCorners({ x, y, w, d, r: 0 }, z, z + h)),
    SERVICE_VIEW.width,
    SERVICE_VIEW.height,
    { pad: 12 }
  );
  return <g className="iso-art">{draw(kitOf(P))}</g>;
}

function kitOf(P: Projection) {
  return {
    box: (tone: Tone, [x, y, z, w, d, h]: Box) => (
      <g data-tone={tone}>
        <Solid paths={slabOf({ x, y, w, d, r: 0 }, z, h, P, 0)} />
      </g>
    ),
    drum: (tone: Tone, x: number, y: number, z: number, radius: number, h: number) => (
      <g data-tone={tone}>
        <Solid paths={cylinder(x, y, radius, z, h, P, 14)} />
      </g>
    ),
    // Upright plane facing the viewer's left: u runs along x, v runs down from z.
    face: (x: number, y: number, z: number, children: ReactNode) => (
      <g transform={sideMatrix([x, y], z, P, 'left')}>{children}</g>
    ),
    // Floor plane: u runs along x, v along y.
    top: (x: number, y: number, z: number, children: ReactNode) => (
      <g transform={topMatrix([x, y], z, P)}>{children}</g>
    ),
  };
}

const rect = (u: number, v: number, w: number, h: number, tone: Tone, rx = 1) => (
  <rect key={`${u} ${v}`} className={fill(tone)} x={u} y={v} width={w} height={h} rx={rx} />
);
const dot = (u: number, v: number, r: number, tone: Tone) => (
  <circle key={`${u} ${v}`} className={fill(tone)} cx={u} cy={v} r={r} />
);
// Abstract text line.
const bar = (u: number, v: number, w: number, h = 2.4) => (
  <rect key={`${u} ${v}`} className="fig-text" x={u} y={v} width={w} height={h} rx={h / 2} />
);

// Fig. 2: search bar and magnifier over ranked results, the first one raised.
const seo = figure(
  [[0, 0, 0, 120, 6, 112], [6, 6, 8, 108, 12, 60], [128, 8, 6, 30, 4, 82]],
  ({ box, face }) => (
    <>
      {box('paper', [0, 0, 0, 120, 6, 112])}
      {face(0, 6, 112, (
        <>
          <rect className="fig-slot" x={8} y={8} width={104} height={16} rx={8} />
          {bar(18, 14, 46, 4)}
        </>
      ))}
      {[6, 24].map((z) => (
        <g key={z}>
          {box('paper', [10, 6, z, 100, 5, 14])}
          {face(10, 11, z + 14, [rect(4, 3, 8, 8, z === 6 ? 'sage' : 'coral'), bar(17, 3.5, 46, 2.8), bar(17, 8.5, 72, 2)])}
        </g>
      ))}
      <g className="fig-move">
      {box('larimar', [6, 6, 46, 108, 12, 24])}
      {face(6, 18, 70, (
        <>
          {rect(5, 4, 22, 16, 'amber', 2)}
          <text className="fig-slate font-mono" x={16} y={16} fontSize={12} fontWeight={700} textAnchor="middle">
            #1
          </text>
          {rect(34, 6, 52, 4.5, 'paper', 2)}
          {rect(34, 15, 66, 3, 'paper', 1.5)}
        </>
      ))}
      {face(0, 18, 112, (
        <g fill="none">
          <path className="fig-glass" d="M108 26l13 14" strokeWidth={7} />
          <circle className="fig-lens" cx={99} cy={16} r={13} strokeWidth={5} />
        </g>
      ))}
      </g>
      <g className="fig-move fig-late">
      {[8, 12].map((y) =>
        <g key={y}>
          {face(128, y, 88, <path className={y === 8 ? 'fig-coral fig-deep' : 'fig-coral fig-edge'} d="M15 0L32 24H22V82H8V24H-2Z" />)}
        </g>
      )}
      </g>
    </>
  )
);

// Fig. 3: dashboard screen with KPI tiles, bar chart, donut and line chart.
const data = figure(
  [[0, 0, 0, 140, 6, 108], [48, -4, -14, 44, 28, 4]],
  ({ box, face }) => (
    <>
      {box('slate', [48, -4, -14, 44, 28, 4])}
      {box('slate', [62, -1, -10, 16, 5, 10])}
      {box('slate', [0, 0, 0, 140, 6, 108])}
      {face(0, 6, 108, (
        <>
          {rect(4, 4, 132, 100, 'paper', 2)}
          <rect className="fig-slot" x={9} y={43} width={66} height={57} rx={2} />
          {[[22, 'larimar'], [36, 'coral'], [29, 'sage'], [46, 'amber'], [39, 'larimar'], [52, 'coral']].map(([h, tone], i) =>
            rect(13 + i * 10, 96 - (h as number), 7, h as number, tone as Tone, 0.5)
          )}
          <rect className="fig-slot" x={80} y={43} width={51} height={30} rx={2} />
          <g fill="none" strokeWidth={7} transform="rotate(-90 96 58)">
            <circle className="fig-s-larimar" cx={96} cy={58} r={9} />
            <circle className="fig-s-amber" cx={96} cy={58} r={9} pathLength={100} strokeDasharray="30 70" />
            <circle className="fig-s-coral" cx={96} cy={58} r={9} pathLength={100} strokeDasharray="18 82" strokeDashoffset={-30} />
          </g>
          {[['amber', 50], ['coral', 56], ['larimar', 62]].map(([tone, v]) => dot(115, v as number, 2.2, tone as Tone))}
          <rect className="fig-slot" x={80} y={77} width={51} height={23} rx={2} />
          <polyline className="fig-s-larimar" fill="none" strokeWidth={2.6} points="84,95 92,89 100,92 108,83 117,86 127,79" />
          {dot(127, 79, 2.6, 'coral')}
        </>
      ))}
      <g className="fig-move">
      {(['larimar', 'coral', 'amber'] as const).map((tone, i) => (
        <g key={tone}>
          {box(tone, [9 + i * 42, 6, 76, 38, 4, 24])}
          {face(9 + i * 42, 10, 100, [
            rect(5, 5, 18, 3, 'paper', 1.5),
            rect(5, 11.5, 26, 7, 'paper', 1.5),
          ])}
        </g>
      ))}
      </g>
    </>
  )
);

// Fig. 4: a browser page being composed, two blocks still above their slots, code beside it.
const web = figure(
  [[0, 0, 0, 120, 6, 108], [0, 6, 4, 60, 24, 84], [118, 30, -8, 56, 5, 58]],
  ({ box, face }) => (
    <>
      {box('paper', [0, 0, 0, 120, 6, 108])}
      {face(0, 6, 108, (
        <>
          {rect(0, 0, 120, 17, 'slate', 0)}
          {dot(8, 8.5, 3, 'coral')}
          {dot(17, 8.5, 3, 'amber')}
          {dot(26, 8.5, 3, 'sage')}
          {rect(35, 4, 77, 9, 'paper', 4.5)}
          {bar(41, 7.3, 34)}
          {rect(8, 23, 104, 13, 'larimar')}
          {rect(13, 27.5, 14, 4, 'paper')}
          {[66, 80, 94].map((u) => rect(u, 28, 11, 3, 'paper'))}
          <rect className="fig-hole" x={8} y={42} width={52} height={40} />
          {[44, 52, 60, 68].map((v, i) => bar(68, v, [44, 36, 42, 26][i]!, 3.5))}
          <rect className="fig-hole" x={8} y={89} width={36} height={12} />
        </>
      ))}
      <g className="fig-move">
      {box('coral', [8, 22, 0, 36, 5, 12])}
      {face(8, 27, 12, rect(8, 4.5, 20, 3.5, 'paper', 1.5))}
      </g>
      <g className="fig-move fig-late">
      {box('sage', [4, 18, 44, 52, 5, 40])}
      {face(4, 23, 84, (
        <>
          {rect(3, 3, 46, 34, 'paper')}
          {dot(37, 13, 5, 'amber')}
          <path className="fig-sage" d="M3 37L18 17L28 30L34 24L49 37Z" />
        </>
      ))}
      </g>
      {box('slate', [118, 30, -8, 56, 5, 58])}
      {face(118, 35, 50, (
        <>
          <path className="fig-s-amber" fill="none" strokeWidth={3} d="M14 7L8 13L14 19M30 6L24 20M40 7L46 13L40 19" />
          {([[6, 26, 22, 'coral'], [12, 33, 30, 'amber'], [18, 40, 18, 'larimar'], [12, 47, 36, 'sage']] as const).map(
            ([u, v, w, tone]) => rect(u, v, w, 3.5, tone, 1.5)
          )}
        </>
      ))}
    </>
  )
);

// Fig. 5: support desk with a CRM ticket pipeline, headset, chat bubble, keyboard and mug.
const assistance = figure(
  [[0, 0, 0, 150, 68, 40], [22, 6, 40, 92, 5, 76], [-4, 30, 96, 40, 4, 34]],
  ({ box, drum, face, top }) => (
    <>
      {[[3, 3], [141, 3], [3, 59], [141, 59]].map(([x, y]) => (
        <g key={`${x} ${y}`}>{box('slate', [x!, y!, 0, 6, 6, 40])}</g>
      ))}
      {box('amber', [0, 0, 40, 150, 68, 5])}
      {box('slate', [52, 6, 45, 32, 18, 2])}
      {box('slate', [63, 8, 47, 10, 4, 11])}
      {box('slate', [22, 12, 55, 92, 5, 62])}
      {face(22, 17, 117, (
        <>
          {rect(3, 3, 86, 56, 'paper', 2)}
          {(['larimar', 'amber', 'sage'] as const).map((tone, column) => (
            <g key={tone}>
              {rect(7 + column * 27, 7, 24, 5, tone)}
              {Array.from({ length: 3 - column }, (_, row) => (
                <g key={row}>
                  <rect className="fig-slot" x={7 + column * 27} y={15 + row * 14} width={24} height={12} rx={1.5} />
                  {dot(13 + column * 27, 21 + row * 14, 3.2, row ? tone : 'coral')}
                  {bar(18 + column * 27, 18 + row * 14, 10, 2)}
                  {bar(18 + column * 27, 22.5 + row * 14, 7, 2)}
                </g>
              ))}
            </g>
          ))}
        </>
      ))}
      {drum('slate', 132, 24, 45, 9, 2)}
      <g className="fig-move">
      {face(112, 24, 88, (
        <>
          <path className="fig-s-slate" fill="none" strokeWidth={3} d="M20 18V41" />
          <path className="fig-s-slate" fill="none" strokeWidth={5} d="M6 22C6 -4 34 -4 34 22" />
          {rect(1, 17, 10, 18, 'coral', 4)}
          {rect(29, 17, 10, 18, 'coral', 4)}
          <path className="fig-s-slate" fill="none" strokeWidth={2.4} d="M6 34Q7 43 18 42" />
          {dot(19, 42, 2.8, 'slate')}
        </>
      ))}
      </g>
      {box('paper', [36, 42, 45, 62, 20, 3])}
      {top(36, 42, 48, (
        <>
          {[3, 8.5].flatMap((v) => Array.from({ length: 9 }, (_, i) => rect(3.5 + i * 6.2, v, 4.6, 3.8, 'slate', 0.5)))}
          {rect(16, 14, 30, 3.5, 'slate', 0.5)}
        </>
      ))}
      {box('coral', [106, 48, 45, 9, 13, 3])}
      {face(125, 53, 62, <path className="fig-s-larimar" fill="none" strokeWidth={3} d="M12 3Q22 3 20 9T11 13" />)}
      {drum('larimar', 130, 53, 45, 7, 16)}
      {top(130, 53, 61, <circle className="fig-slate" r={5} />)}
      <g className="fig-move fig-late">
      {face(-4, 34, 130, (
        <>
          <path className="fig-larimar fig-edge" d="M4 0H40Q44 0 44 4V24Q44 28 40 28H24L32 38L12 28H4Q0 28 0 24V4Q0 0 4 0Z" />
          {[11, 22, 33].map((u) => dot(u, 14, 3.6, 'paper'))}
        </>
      ))}
      </g>
    </>
  )
);

export const SERVICE_ART: Record<ServiceId, ReactNode> = { seo, data, web, assistance };
