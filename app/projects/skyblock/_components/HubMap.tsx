import { cn } from "@/lib/utils";

type Pool = "village" | "mine" | "forest" | "spiders";

const POOLS: Record<Pool, { label: string; className: string }> = {
  village: {
    label: "Vilarejo, Fazenda and Cânion",
    className: "fill-emerald-500/25 stroke-emerald-500",
  },
  mine: {
    label: "Mina",
    className: "fill-sky-500/25 stroke-sky-500",
  },
  forest: {
    label: "The five forests",
    className: "fill-amber-500/25 stroke-amber-500",
  },
  spiders: {
    label: "Covil das Aranhas",
    className: "fill-rose-500/25 stroke-rose-500",
  },
};

// Zone bounds in blocks: x1, z1, x2, z2. Labels that don't fit go beside the zone.
const ZONES: {
  name: string;
  pool: Pool;
  bounds: [number, number, number, number];
  labelSide?: "left" | "right";
}[] = [
  { name: "Vilarejo", pool: "village", bounds: [-227, -148, 209, 160] },
  { name: "Fazenda", pool: "village", bounds: [-14, 153, 137, 279] },
  { name: "Cânion", pool: "village", bounds: [-24, 311, 135, 446] },
  { name: "Mina", pool: "mine", bounds: [-435, 3, -239, 194] },
  {
    name: "Selva",
    pool: "forest",
    bounds: [81, -228, 170, -150],
    labelSide: "right",
  },
  {
    name: "Eucaliptos",
    pool: "forest",
    bounds: [104, -306, 193, -239],
    labelSide: "right",
  },
  {
    name: "Taiga",
    pool: "forest",
    bounds: [52, -386, 134, -317],
    labelSide: "right",
  },
  {
    name: "Floresta Escura",
    pool: "forest",
    bounds: [-38, -355, 33, -268],
    labelSide: "left",
  },
  {
    name: "Savana",
    pool: "forest",
    bounds: [-71, -249, 0, -166],
    labelSide: "left",
  },
  { name: "Covil das Aranhas", pool: "spiders", bounds: [224, -149, 525, 99] },
];

const MIN_X = -435;
const MIN_Z = -386;
const WIDTH = 960;
const HEIGHT = 832;
const PADDING = 24;

const OTHER_WORLDS = ["Nether", "The End", "Dungeon"];

export default function HubMap() {
  return (
    <figure className="w-full max-w-5xl space-y-4">
      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[1.6fr_1fr]">
        <svg
          viewBox={`${-PADDING} ${-PADDING} ${WIDTH + 2 * PADDING} ${HEIGHT + 2 * PADDING}`}
          className="bg-muted/40 w-full rounded-lg border"
          role="img"
          aria-label="Map of the Skyblock hub, to scale, with each zone colored by the pool of servers that ran it."
        >
          {ZONES.map(({ name, pool, bounds: [x1, z1, x2, z2], labelSide }) => {
            const x = x1 - MIN_X;
            const y = z1 - MIN_Z;
            const w = x2 - x1;
            const h = z2 - z1;
            const labelX =
              labelSide === "left"
                ? x - 10
                : labelSide === "right"
                  ? x + w + 10
                  : x + w / 2;
            return (
              <g key={name}>
                <rect
                  x={x}
                  y={y}
                  width={w}
                  height={h}
                  rx={6}
                  strokeWidth={2}
                  className={POOLS[pool].className}
                />
                <text
                  x={labelX}
                  y={y + h / 2 + 8}
                  textAnchor={
                    labelSide === "left"
                      ? "end"
                      : labelSide === "right"
                        ? "start"
                        : "middle"
                  }
                  className={cn(
                    "fill-foreground font-semibold",
                    name === "Vilarejo" ? "text-[34px]" : "text-[22px]",
                  )}
                >
                  {name}
                </text>
              </g>
            );
          })}
        </svg>
        <div className="space-y-5 text-sm">
          <ul className="space-y-2">
            {(Object.keys(POOLS) as Pool[]).map((pool) => (
              <li key={pool} className="flex items-center gap-3">
                <svg
                  viewBox="0 0 24 18"
                  className="h-4 w-6 shrink-0"
                  aria-hidden
                >
                  <rect
                    x="1"
                    y="1"
                    width="22"
                    height="16"
                    rx="3"
                    strokeWidth={2}
                    className={POOLS[pool].className}
                  />
                </svg>
                {POOLS[pool].label}
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground">
            Each color is a pool of identical servers. Walking through a portal
            or a launch pad into a zone of another color moves the player to a
            server of that pool.
          </p>
          <div className="grid grid-cols-3 gap-2">
            {OTHER_WORLDS.map((world) => (
              <div
                key={world}
                className="bg-card rounded-lg border px-2 py-3 text-center"
              >
                <p className="font-semibold">{world}</p>
                <p className="text-muted-foreground text-xs">own servers</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="text-muted-foreground text-center text-sm">
        The shared hub, to scale (about 960 × 830 blocks). Zone names are the
        in-game ones: the whole game was in Portuguese.
      </figcaption>
    </figure>
  );
}
