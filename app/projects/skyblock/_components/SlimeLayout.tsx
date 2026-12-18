import { cn } from "@/lib/utils";

const HEADER = [
  { label: "B1 0B", note: "magic" },
  { label: "06", note: "version" },
  { label: "01", note: "world version" },
  { label: "minX minZ", note: "first chunk" },
  { label: "width depth", note: "grid size" },
  { label: "bitmask", note: "which chunks exist" },
];

const BLOCKS = [
  {
    label: "Chunks",
    note: "block ids, metadata, light, heightmap, biomes",
    grow: "md:flex-[4]",
  },
  { label: "Tile entities", note: "chests, signs, heads", grow: "md:flex-[2]" },
  {
    label: "Entities",
    note: "armor stands, mobs, item frames",
    grow: "md:flex-[2]",
  },
  {
    label: "Extra",
    note: "game data: minions, mailbox, portals",
    grow: "md:flex-[2]",
  },
];

export default function SlimeLayout() {
  return (
    <figure className="w-full max-w-5xl space-y-4">
      <div className="flex flex-col gap-2 md:flex-row">
        <div className="bg-card flex flex-wrap gap-1 rounded-lg border p-2 md:flex-[3]">
          {HEADER.map((field) => (
            <div
              key={field.label}
              className="bg-muted/60 flex-1 rounded px-2 py-1.5 text-center"
            >
              <p className="font-mono text-xs font-semibold whitespace-nowrap">
                {field.label}
              </p>
              <p className="text-muted-foreground text-[11px] leading-tight">
                {field.note}
              </p>
            </div>
          ))}
        </div>
        {BLOCKS.map((block) => (
          <div
            key={block.label}
            className={cn(
              "border-primary/60 bg-primary/5 flex flex-col rounded-lg border px-3 py-2",
              block.grow,
            )}
          >
            <p className="text-sm font-semibold">{block.label}</p>
            <p className="text-muted-foreground text-xs leading-snug">
              {block.note}
            </p>
            <p className="text-primary mt-auto pt-1 font-mono text-[11px]">
              zstd · sizes first
            </p>
          </div>
        ))}
      </div>
      <figcaption className="text-muted-foreground text-center text-sm">
        A whole island in one file: a tiny header, then four zstd-compressed
        blocks, each preceded by its compressed and uncompressed size.
      </figcaption>
    </figure>
  );
}
