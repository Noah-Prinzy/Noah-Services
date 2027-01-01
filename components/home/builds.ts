import type { PackageId } from "@/data/packages"

type Cell = [x: number, y: number, z: number]
export type Build = {
  cells: Cell[]
  /** Blocks not there yet, drawn as dashed outlines. */
  missing?: Cell[]
  /** A block that hangs above its place. */
  floating?: Cell[]
}

const box = (w: number, d: number, h: number, x0 = 0, y0 = 0, z0 = 0) => {
  const cells: Cell[] = []
  for (let z = 0; z < h; z++)
    for (let x = 0; x < w; x++)
      for (let y = 0; y < d; y++) cells.push([x + x0, y + y0, z + z0])
  return cells
}

/** The size of each package, in blocks. All together they use fewer than 64. */
export const BUILDS: Record<PackageId, Build> = {
  one: { cells: box(1, 1, 1) },
  business: { cells: [...box(2, 2, 1), [0, 0, 1]] },
  shop: {
    cells: [...box(3, 2, 1), ...box(2, 1, 1, 0, 0, 1), [2, 0, 1], [0, 0, 2]],
  },
  app: { cells: [...box(3, 3, 2), ...box(2, 2, 1, 0, 0, 2), [0, 0, 3]] },
  makeover: { cells: box(2, 1, 2), missing: box(2, 2, 2) },
  care: {
    cells: box(2, 2, 2).filter((c) => c.join() !== "1,1,1"),
    floating: [[1, 1, 2.3]],
  },
}
