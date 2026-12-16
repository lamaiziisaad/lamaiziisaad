/**
 * Orthographic sections of a trefoil, used for the artwork on my profile.
 * Run with Node.js 22+ to print the SVG geometry, farthest sections first.
 */
import { pathToFileURL } from "node:url";

const { cos, sin, hypot, PI } = Math;
const round = n => Number(n.toFixed(2));

export function point(t) {
  const a = sin(t) + 2 * sin(2 * t);
  const b = cos(t) - 2 * cos(2 * t);
  const c = -1.26 * sin(3 * t);
  const y = b * cos(0.44) - c * sin(0.44);
  const z = b * sin(0.44) + c * cos(0.44);
  return [
    (a * cos(-0.49) - y * sin(-0.49)) * 68,
    (a * sin(-0.49) + y * cos(-0.49)) * 68,
    z * 68
  ];
}

export function sections(count = 278) {
  if (!Number.isInteger(count) || count < 3 || count > 4096)
    throw new RangeError("Choose an integer from 3 to 4096");

  return Array.from({ length: count }, (_, i) => {
    const t = 2 * PI * i / count;
    const [x, y, z] = point(t);
    const [x1, y1, z1] = point(t + 0.0001);
    const dx = x1 - x, dy = y1 - y, dz = z1 - z;
    // A circle perpendicular to the tangent projects to an ellipse.
    const rx = 52 + 7 * sin(3 * t + 1.1);
    const ratio = Math.abs(dz / hypot(dx, dy, dz));
    return {
      x: round(x), y: round(y), z,
      angle: round(Math.atan2(-dx, dy) * 180 / PI),
      rx: round(rx), ry: round(Math.max(0.16, ratio) * rx),
      edge: cos(2 * t - 0.9) > 0 ? "edge" : "ice",
      opacity: round(0.6 - 0.28 * cos(t * 3 + 0.1) + 0.11 * sin(t * 7))
    };
  }).sort((a, b) => a.z - b.z);
}

export function geometry(count) {
  return sections(count).map(({ x, y, angle, rx, ry, edge, opacity }) =>
    `<ellipse transform="translate(${x} ${y}) rotate(${angle})" rx="${rx}" ry="${ry}" fill="url(#ink)" stroke="url(#${edge})" stroke-width="1.8" stroke-opacity="${opacity}"/>`
  ).join("");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const count = Number(process.argv[2] ?? 278);
  console.log(geometry(count));
}
