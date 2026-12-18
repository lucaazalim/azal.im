import { cn } from "@/lib/utils";
import {
  ArrowDown,
  ArrowRight,
  Brain,
  Database,
  HardDrive,
  Network,
  User,
} from "lucide-react";
import { ReactNode } from "react";

const ISLAND_SERVERS = [
  { name: "islands-7", islands: 12 },
  { name: "islands-12", islands: 7 },
  { name: "islands-3", islands: 2, next: true },
];

const ROUTES_EXAMPLE = [
  ["5f3a…c1", "islands-7"],
  ["61b0…9e", "islands-12"],
  ["60d2…77", "islands-3"],
];

function Column({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <h4 className="text-muted-foreground font-mono text-xs tracking-wider uppercase">
        {title}
      </h4>
      {children}
    </div>
  );
}

function Box({
  children,
  highlight,
  className,
}: {
  children: ReactNode;
  highlight?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "bg-card rounded-lg border px-4 py-3 text-sm",
        highlight && "border-primary/60",
        className,
      )}
    >
      {children}
    </div>
  );
}

function Arrow() {
  return (
    <div className="text-muted-foreground flex items-center justify-center">
      <ArrowDown className="size-5 md:hidden" />
      <ArrowRight className="hidden size-5 md:block" />
    </div>
  );
}

/** A tiny floating island: grass on top, dirt below, and a tree. */
function IslandIcon() {
  return (
    <svg viewBox="0 0 34 34" className="size-full" aria-hidden>
      <rect x="0" y="15" width="34" height="7" className="fill-green-500" />
      <rect x="4" y="22" width="26" height="6" className="fill-amber-800" />
      <rect x="10" y="28" width="14" height="4" className="fill-amber-800" />
      <rect x="21" y="6" width="3" height="9" className="fill-amber-950" />
      <rect x="17" y="0" width="12" height="9" className="fill-green-700" />
    </svg>
  );
}

function IslandServer({
  name,
  islands,
  next,
}: {
  name: string;
  islands: number;
  next?: boolean;
}) {
  return (
    <Box highlight={next} className="px-3">
      <p className="font-mono text-xs font-semibold">{name}</p>
      <div className="mt-2 grid grid-cols-4 gap-1">
        {Array.from({ length: 12 }, (_, i) => (
          <div
            key={i}
            className="bg-muted/60 aspect-square rounded-sm border p-0.5"
          >
            {i < islands && <IslandIcon />}
          </div>
        ))}
      </div>
      <p
        className={cn(
          "mt-2 text-xs",
          next ? "text-primary font-semibold" : "text-muted-foreground",
        )}
      >
        {islands} of 12
        {islands === 12 && " · full"}
        {next && " · gets the next island"}
      </p>
    </Box>
  );
}

export default function ArchitectureDiagram() {
  return (
    <figure className="w-full max-w-5xl space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-[0.8fr_auto_1fr_auto_1.6fr]">
        <Column title="Player">
          <Box>
            <p className="flex items-center gap-2 font-semibold">
              <User className="text-primary size-4 shrink-0" />
              Lobby
            </p>
            <p className="text-muted-foreground">Clicks the Skyblock NPC</p>
          </Box>
          <Box>
            <p className="flex items-center gap-2 font-semibold">
              <Network className="text-primary size-4 shrink-0" />
              Proxy
            </p>
            <p className="text-muted-foreground">
              Moves the connection to the chosen server
            </p>
          </Box>
        </Column>
        <Arrow />
        <Column title="Coordinator">
          <Box highlight>
            <p className="flex items-center gap-2 font-semibold">
              <Brain className="text-primary size-4 shrink-0" />
              Skyblock Brain
            </p>
            <ul className="text-muted-foreground mt-2 list-disc space-y-1 pl-4">
              <li>Finds the player&apos;s island</li>
              <li>Prefers the server where co-op mates already are</li>
              <li>Otherwise picks the emptiest one</li>
              <li>Rate-limits joins per server</li>
            </ul>
          </Box>
          <Box>
            <p className="flex items-center gap-2 font-semibold">
              <Database className="text-primary size-4 shrink-0" />
              Redis: island routes
            </p>
            <div className="mt-2 space-y-1 font-mono text-xs">
              {ROUTES_EXAMPLE.map(([island, server]) => (
                <p key={island}>
                  {island} <span className="text-muted-foreground">→</span>{" "}
                  {server}
                </p>
              ))}
            </div>
          </Box>
        </Column>
        <Arrow />
        <Column title="Island servers">
          <div className="grid grid-cols-3 gap-2 md:grid-cols-1 lg:grid-cols-3 lg:gap-3">
            {ISLAND_SERVERS.map((server) => (
              <IslandServer key={server.name} {...server} />
            ))}
          </div>
          <p className="text-muted-foreground text-sm">
            Only islands with someone on them are loaded, up to 12 per server.
          </p>
        </Column>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Box>
          <p className="flex items-center gap-2 font-semibold">
            <HardDrive className="text-primary size-4 shrink-0" />
            <span>
              Distributed file system: one <code>.slime</code> file per island
            </span>
          </p>
          <p className="text-muted-foreground mt-1">
            Read when the first player arrives, written back 30 seconds after
            the last one leaves. Copied offsite every night.
          </p>
          <p className="mt-2 font-mono text-xs">islands/c1/5f3a…c1.slime</p>
        </Box>
        <Box>
          <p className="flex items-center gap-2 font-semibold">
            <Database className="text-primary size-4 shrink-0" />
            MongoDB
          </p>
          <p className="text-muted-foreground mt-1">
            Islands and their members, player profiles and coins, auctions, the
            bank, and a token identifying each island&apos;s last save.
          </p>
        </Box>
      </div>
      <figcaption className="text-muted-foreground text-center text-sm">
        No island had a fixed server. It lived in a file and was loaded into
        whichever server the Brain picked, only while someone was on it.
      </figcaption>
    </figure>
  );
}
