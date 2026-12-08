// Adapted from the anatomy iso-figure kit (only Solid). MIT, Copyright (c) 2026 Ryan. See components/iso/LICENSE.
import type { SolidPaths } from '../iso-kit';

export function Solid({ paths }: { paths: SolidPaths }) {
  return (
    <g className="iso-solid">
      <path className="iso-fill" d={paths.fill} />
      {paths.shades.map((d, shade) => (d ? <path key={shade} className="iso-shade" data-shade={shade} d={d} /> : null))}
      <path className="iso-top" d={paths.top} />
      <path className="iso-line iso-crease" d={paths.crease} />
      <path className="iso-line" d={paths.outline} />
    </g>
  );
}
