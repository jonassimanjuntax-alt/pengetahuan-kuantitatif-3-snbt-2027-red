/**
 * Exact algorithmic triangle counter for coordinate-grid geometry figures.
 * Used to guarantee 100% mathematical accuracy for Q4's SVG stimulus.
 */

export interface Point2D {
  id: string;
  x: number;
  y: number;
}

export interface Segment2D {
  a: [number, number];
  b: [number, number];
}

export interface FoundTriangle {
  vertices: [Point2D, Point2D, Point2D];
  area: number;
}

const EPS = 1e-9;

function pointKey(x: number, y: number): string {
  return `${Math.round(x * 1000)},${Math.round(y * 1000)}`;
}

function isCollinear(p1: Point2D, p2: Point2D, p3: Point2D): boolean {
  const cross =
    (p2.x - p1.x) * (p3.y - p1.y) - (p2.y - p1.y) * (p3.x - p1.x);
  return Math.abs(cross) < EPS;
}

function triangleArea(p1: Point2D, p2: Point2D, p3: Point2D): number {
  return (
    Math.abs(
      (p2.x - p1.x) * (p3.y - p1.y) - (p2.y - p1.y) * (p3.x - p1.x)
    ) / 2
  );
}

function isPointOnSegment(
  p: Point2D,
  a: [number, number],
  b: [number, number]
): boolean {
  const cross = (p.x - a[0]) * (b[1] - a[1]) - (p.y - a[1]) * (b[0] - a[0]);
  if (Math.abs(cross) > EPS) return false;
  const minX = Math.min(a[0], b[0]) - EPS;
  const maxX = Math.max(a[0], b[0]) + EPS;
  const minY = Math.min(a[1], b[1]) - EPS;
  const maxY = Math.max(a[1], b[1]) + EPS;
  return p.x >= minX && p.x <= maxX && p.y >= minY && p.y <= maxY;
}

/**
 * Checks whether the straight segment between p and q is completely covered
 * by a single drawn line (one of the base maximal lines in `segments`).
 */
export function areConnectedByLine(
  p: Point2D,
  q: Point2D,
  lines: Segment2D[]
): boolean {
  return lines.some(
    (line) => isPointOnSegment(p, line.a, line.b) && isPointOnSegment(q, line.a, line.b)
  );
}

/**
 * Canonical maximal lines defining Q4's HOTS geometric figure on grid [0,4]x[0,4].
 * Every point is an integer lattice intersection of these drawn lines.
 */
export const Q4_MAXIMAL_LINES: Segment2D[] = [
  // Outer triangle (0,0)-(0,4)-(4,4)
  { a: [0, 0], b: [0, 4] }, // left vertical x = 0
  { a: [0, 4], b: [4, 4] }, // top horizontal y = 4
  { a: [0, 0], b: [4, 4] }, // main diagonal y = x

  // Internal vertical segments from y = x up to y = 4
  { a: [1, 1], b: [1, 4] },
  { a: [2, 2], b: [2, 4] },
  { a: [3, 3], b: [3, 4] },

  // Internal horizontal segments from x = 0 across to x = y
  { a: [0, 1], b: [1, 1] },
  { a: [0, 2], b: [2, 2] },
  { a: [0, 3], b: [3, 3] },

  // HOTS additional diagonal segments inside the figure meeting cleanly at (1,3)
  { a: [0, 4], b: [2, 2] }, // y = 4 - x from (0,4) to (2,2), passes through (1,3)
  { a: [0, 2], b: [2, 4] }, // y = x + 2 from (0,2) to (2,4), passes through (1,3)
];

/**
 * Returns all integer grid vertices lying on the figure (0 <= x <= y <= 4).
 */
export function getQ4Vertices(): Point2D[] {
  const pts: Point2D[] = [];
  const seen = new Set<string>();
  for (let y = 0; y <= 4; y++) {
    for (let x = 0; x <= y; x++) {
      const k = pointKey(x, y);
      if (!seen.has(k)) {
        seen.add(k);
        pts.push({ id: `(${x},${y})`, x, y });
      }
    }
  }
  return pts;
}

/**
 * Enumerates every valid non-degenerate triangle whose 3 vertices lie in the
 * figure and whose 3 edges lie completely along drawn lines.
 */
export function countTriangles(
  vertices: Point2D[],
  lines: Segment2D[]
): FoundTriangle[] {
  const found: FoundTriangle[] = [];
  const n = vertices.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (!areConnectedByLine(vertices[i], vertices[j], lines)) continue;
      for (let k = j + 1; k < n; k++) {
        if (isCollinear(vertices[i], vertices[j], vertices[k])) continue;
        if (
          areConnectedByLine(vertices[j], vertices[k], lines) &&
          areConnectedByLine(vertices[i], vertices[k], lines)
        ) {
          found.push({
            vertices: [vertices[i], vertices[j], vertices[k]],
            area: triangleArea(vertices[i], vertices[j], vertices[k]),
          });
        }
      }
    }
  }
  return found;
}

export function getQ4Triangles(): FoundTriangle[] {
  return countTriangles(getQ4Vertices(), Q4_MAXIMAL_LINES);
}
