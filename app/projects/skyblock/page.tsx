import PageHeaderDescription from "@/app/_components/header/PageHeaderDescription";
import PageHeaderTitle from "@/app/_components/header/PageHeaderTitle";
import { BASE_URL, ROUTES } from "@/lib/constants";
import { Metadata } from "next";
import MacOSImageFrame from "../../_components/MacOSImageFrame";
import ProjectMain from "../_components/ProjectMain";
import ProjectPageHeader from "../_components/ProjectPageHeader";
import ProjectPageWrapper from "../_components/ProjectPageWrapper";
import ProjectSection from "../_components/ProjectSection";
import ArchitectureDiagram from "./_components/ArchitectureDiagram";
import HubMap from "./_components/HubMap";
import SlimeLayout from "./_components/SlimeLayout";

const VIEWER_URL = "https://skyblock.redesky.com";
const HYPIXEL_DEV_BLOG_URL =
  "https://hypixel.net/threads/dev-blog-5-storing-your-skyblock-island.2190753/";

const DESCRIPTION =
  "Rede Sky's Skyblock: a Hypixel-inspired game mode for Brazilian players, almost a million islands stored in the Slime format, and the website that brought them back in 2026.";

export const metadata: Metadata = {
  title: "Rede Sky Skyblock",
  description: DESCRIPTION,
  openGraph: {
    title: "Rede Sky Skyblock - Luca Azalim",
    description: DESCRIPTION,
    url: BASE_URL + ROUTES.projects("skyblock"),
    type: "website",
  },
  twitter: {
    title: "Rede Sky Skyblock - Luca Azalim",
    description: DESCRIPTION,
  },
};

export default function Page() {
  return (
    <ProjectPageWrapper>
      <ProjectPageHeader>
        <PageHeaderTitle>Rede Sky Skyblock</PageHeaderTitle>
        <PageHeaderDescription>
          Almost a million floating islands, and a way to visit them again.
        </PageHeaderDescription>
      </ProjectPageHeader>
      <ProjectMain>
        <ProjectSection>
          <h2>Summary</h2>
          <p>
            Skyblock was the most ambitious game mode we built at{" "}
            <a href="https://redesky.com" target="_blank">
              Rede Sky
            </a>
            , the Minecraft network I ran for seven years. From February 2020 to
            September 2022, about 860,000 players created 976,000 islands on it.
            When the network shut down, those islands were left sitting in a
            backup, out of reach of the people who built them.
          </p>
          <p>
            In December 2026 I launched{" "}
            <a href={VIEWER_URL} target="_blank">
              skyblock.redesky.com
            </a>
            , a website where any former player types their nick and lands on
            their own island, exactly as it was on its last save. They can walk
            around it with the game&apos;s physics or fly over it, open chests
            to see what was left inside, and switch to any other island they
            played on. It holds 560,954 islands: every one a player actually
            built on.
          </p>
          <p>
            This page tells both stories: how the game mode was built and run,
            and how its islands were brought back four years later.
          </p>
          <div className="flex justify-between gap-5">
            <div>
              <h4>PERIOD</h4>
              2019 – 2022
              <br />
              2026
            </div>
            <div>
              <h4>STACK</h4>
              <ul>
                <li>Java</li>
                <li>Spigot</li>
                <li>MongoDB</li>
                <li>Redis</li>
                <li>Three.js</li>
                <li>Fly.io</li>
              </ul>
            </div>
            <div>
              <h4>LINKS</h4>
              <ul>
                <li>
                  <a href={VIEWER_URL} target="_blank">
                    Island viewer
                  </a>
                </li>
                <li>
                  <a href="https://redesky.com" target="_blank">
                    Rede Sky
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </ProjectSection>
        <MacOSImageFrame
          src="/projects/skyblock/1.png"
          alt="The letter to former players on skyblock.redesky.com"
          width={3200}
          height={1800}
        />
        <ProjectSection>
          <h2>Why the viewer exists</h2>
          <p>
            Since the network closed, I kept getting the same message from
            former players: they wanted to see their island one more time. Some
            had spent the pandemic on it. For a long time there was nothing I
            could send them. The islands were stored in a format the regular
            game can&apos;t open, so handing someone their file wouldn&apos;t
            help.
          </p>
          <p>
            The website opens with a letter explaining that, written in
            Portuguese like everything else on it, and the nick field sits right
            below it. Reading the YouTube videos people made about the closing,
            the same feeling shows up again and again: players calling
            themselves orphans of Brazilian Skyblock, and wishing they had
            downloaded their island while they could.
          </p>
        </ProjectSection>
        <MacOSImageFrame
          src="/projects/skyblock/2.png"
          alt="A player's island rendered in the browser"
          width={3200}
          height={1800}
        />
        <ProjectSection>
          <h2>What Skyblock was</h2>
          <p>
            Classic Skyblock is a survival challenge: you start on a tiny island
            floating in the void with a tree and a chest, and build everything
            from there. Hypixel, the largest Minecraft server in the world,
            turned that idea into SkyBlock, an RPG with its own items, skills,
            collections, minions (little robots that work your island while
            you&apos;re away), a shared hub with zones to explore, an auction
            house and a bank.
          </p>
          <p>
            <b>
              Rede Sky&apos;s Skyblock was openly inspired by Hypixel SkyBlock,
              but adapted for Brazilian players.
            </b>{" "}
            Every item, menu, quest and NPC was in Portuguese, and like the rest
            of the network, it was open to players without a paid Minecraft
            account. As on Hypixel, the server ran on a Minecraft 1.8 base while
            also accepting newer versions of the game. The hub had its own map,
            with zones such as the Vilarejo (village), the Mina (mine), five
            forests and the Covil das Aranhas (spiders&apos; den), plus even a
            North Pole for Christmas.
          </p>
          <p>
            It quickly found its audience. During the pandemic, YouTubers ran
            long series building their islands from scratch, and by 2021 players
            were creating more than 45,000 islands a month, with creators as far
            away as India recommending it to their viewers. While the network
            was open, more than a hundred YouTube videos were made about
            Skyblock alone, adding up to about 340,000 views. Years after the
            network closed, players still talk about it with nostalgia, and
            several servers have advertised a &quot;Skyblock like Rede
            Sky&apos;s&quot;.
          </p>
          <p>A few numbers from the game&apos;s code and data:</p>
          <ul>
            <li>
              <b>313 custom items </b>plus 35 armor sets, across seven rarities,
              from Comum (common) to Exclusivo (exclusive).
            </li>
            <li>
              <b>44 minion types</b>, 74 custom mobs, 48 custom enchantments and
              44 collections.
            </li>
            <li>
              <b>34 areas</b> spread over the hub, the Nether, the End and a
              dungeon.
            </li>
            <li>
              <b>About 130,000 lines of Java</b> and 21,764 commits by 15
              developers. Development started in June 2019, eight months before
              launch.
            </li>
            <li>
              <b>976,000 islands</b>, 84,000 of them shared by co-op teams. Even
              in its last full month, August 2022, players created more than
              15,000 new islands.
            </li>
          </ul>
        </ProjectSection>
        <ProjectSection>
          <h2>Architecture</h2>
          <p>
            A Minecraft server is a single process with a single main thread
            that runs the whole world 20 times a second. One server comfortably
            holds a hundred or so players, and Skyblock needed room for far more
            than that. So the game had to be split across many servers, in two
            different ways.
          </p>
          <h3>The hub: one map, many copies</h3>
          <p>
            The shared map was cut into zones, and each group of zones ran on
            its own pool of identical servers. The Vilarejo alone could have up
            to 28 copies running at the same time. Walking through a portal or a
            launch pad into a zone of another pool moved the player to a server
            of that pool, carrying their profile with them. The Nether, the End
            and the dungeon were separate worlds with servers of their own.
          </p>
        </ProjectSection>
        <HubMap />
        <ProjectSection>
          <h3>Islands: loaded on demand</h3>
          <p>
            Islands were the opposite problem: hundreds of thousands of small
            private worlds, most of them empty at any given moment. No island
            had a server of its own. Each one lived as a file, and was loaded
            only while someone was on it. A single process, the{" "}
            <b>Skyblock Brain</b>, decided where everything went:
          </p>
          <ol>
            <li>
              The player clicks the Skyblock NPC in the lobby, and the lobby
              tells the Brain.
            </li>
            <li>
              The Brain looks up the player&apos;s island in MongoDB, creating a
              new one for first-timers.
            </li>
            <li>
              It checks Redis to see if the island is already loaded somewhere.
              If not, it picks an island server: preferably one where the
              player&apos;s co-op mates already are, otherwise the emptiest one.
              Each server held up to 12 islands.
            </li>
            <li>
              The chosen server reads the island&apos;s file, checks that it is
              the latest save, registers the route in Redis, and asks the proxy
              to bring the player over.
            </li>
            <li>
              Thirty seconds after the last player leaves, the island is saved
              back to its file and unloaded.
            </li>
          </ol>
          <p>
            Servers and the Brain talked over a Redis-based message bus. The
            servers themselves were short-lived: the network&apos;s orchestrator
            started fresh ones and retired old ones every few hours, which only
            worked because no island or zone was tied to a particular machine.
          </p>
        </ProjectSection>
        <ArchitectureDiagram />
        <ProjectSection>
          <h2>The Slime format</h2>
          <p>
            Hypixel had faced the same storage problem first. In July 2019 they
            published{" "}
            <a href={HYPIXEL_DEV_BLOG_URL} target="_blank">
              Dev Blog #5: Storing your SkyBlock Island
            </a>
            , which described the <b>Slime format</b>, a file format they
            designed to store small worlds. Our island storage follows that
            format, with our own implementation of it.
          </p>
          <p>
            Minecraft&apos;s own format, Anvil, is made for one big, endless
            world that is read a piece at a time. A world is a folder with
            settings, player data and region files, each covering 32 × 32 chunks
            (columns of 16 × 16 blocks). That design wastes a lot when the world
            is a small island:
          </p>
          <ul>
            <li>
              <b>Padding: </b>every chunk takes whole 4 KB sectors in its region
              file, and every region file starts with an 8 KB header. An island
              built around the center of the world spans four region files.
            </li>
            <li>
              <b>Weak compression: </b>each chunk is compressed on its own with
              zlib, so nothing is shared between neighbors.
            </li>
            <li>
              <b>Extra data: </b>chunks are stored as NBT, Minecraft&apos;s
              tagged binary format, with field names repeated in every chunk and
              fields an island never needs, such as how long players have spent
              in each chunk.
            </li>
            <li>
              <b>Many files: </b>a folder per world, times a million worlds, is
              painful to store, copy and back up.
            </li>
          </ul>
          <p>
            A Slime file holds a whole island in one go: a small header, a
            bitmask saying which chunks exist, then four blocks compressed with
            zstd. Inside the chunk block there is no NBT, just the raw arrays
            the server keeps in memory, so loading is mostly a copy. Empty
            chunks aren&apos;t stored at all, and the only NBT left is for
            things that need it: chests, signs, entities and our own game data.
          </p>
        </ProjectSection>
        <SlimeLayout />
        <ProjectSection>
          <p>That buys a lot for a game like Skyblock:</p>
          <ul>
            <li>
              <b>Small files: </b>976,000 islands took 32.5 GB, about 33 KB each
              on average. A fresh starter island was around 30 KB.
            </li>
            <li>
              <b>Fast loads: </b>one sequential read and one decompression per
              island, with no per-chunk lookups or NBT parsing for blocks.
            </li>
            <li>
              <b>Simple storage: </b>an island is a single file named after its
              id, spread over 256 folders on a distributed file system that
              every island server mounted. Backups were a nightly copy of those
              files.
            </li>
            <li>
              <b>Room for game data: </b>the extra block let the game store its
              own state next to the blocks, such as each minion&apos;s type,
              tier and storage, the island&apos;s mailbox and its portals.
            </li>
          </ul>
        </ProjectSection>
        <ProjectSection>
          <h2>Challenge: never load an island twice</h2>
          <p>
            Moving islands between servers creates a nasty failure mode: if two
            servers ever have the same island loaded, or one loads it before the
            other finishes saving, someone&apos;s progress is lost or
            duplicated. Several layers prevented that:
          </p>
          <ul>
            <li>
              <b>Locks: </b>a server writes a lock file next to the island when
              it loads it for writing, and refuses to load an island that is
              already locked.
            </li>
            <li>
              <b>Save tokens: </b>every save gets a new id, recorded in MongoDB
              along with the server that wrote it. A server that loads a file
              whose save doesn&apos;t match the database refuses it, instead of
              letting the player play on a stale copy.
            </li>
            <li>
              <b>Safe writes: </b>the previous file is kept aside until the new
              one is fully written, so a crash in the middle of a save never
              leaves a half-written island.
            </li>
            <li>
              <b>Backpressure: </b>the Brain limited how many players it sent to
              each server per second, so a server that had just started
              wasn&apos;t flooded with island loads, and it blocked new joins
              while backups ran.
            </li>
          </ul>
          <p>
            On top of that, every failed save sent an alert straight to the
            team&apos;s Telegram, with the island and the error, so someone
            could look into it right away instead of waiting for a player to
            report a lost island.
          </p>
        </ProjectSection>
        <ProjectSection>
          <h2>Challenge: an economy that can&apos;t be duplicated</h2>
          <p>
            The hardest problems weren&apos;t in storage but in the economy.
            Players move between servers constantly, and every move means saving
            the profile on one server and loading it on another. Any gap in that
            handoff can duplicate items or coins, and in an MMO economy,
            duplication spreads fast.
          </p>
          <p>
            Days after launch, a player found a way to crash a Skyblock server
            by shooting a custom NPC with a special bow, right after depositing
            millions of coins in the bank. The crash duplicated the coins, he
            spent them on items, and we had to take the game down for
            maintenance to find the flaw, measure the damage and roll it back.
            Dupes became their own category of bug, with fixes in the code until
            the very last days of the network. Transfers between servers went
            through an explicit handshake: the proxy asks the current server to
            release the player, which saves them, before connecting them
            anywhere else.
          </p>
        </ProjectSection>
        <MacOSImageFrame
          src="/projects/skyblock/3.png"
          alt="A double chest opened in the island viewer, drawn like the game's own screen"
          width={3200}
          height={1800}
        />
        <ProjectSection>
          <h2>Challenge: bringing the islands back</h2>
          <p>
            Four years later, all I had was the backup: 976,499 Slime files and
            the databases. Building the viewer meant reading those files without
            any of the server code:
          </p>
          <ul>
            <li>
              <b>Parsing in the browser: </b>the island file is downloaded as is
              and decoded in JavaScript, with a pure-JS zstd decompressor and a
              small NBT reader. The parser reads every file down to its last
              byte.
            </li>
            <li>
              <b>Rendering 1.8: </b>blocks are meshed in Web Workers with{" "}
              <a
                href="https://github.com/PrismarineJS/prismarine-viewer"
                target="_blank"
              >
                prismarine-viewer
              </a>{" "}
              on top of Three.js. Its 1.8 models drew every colored wool and
              every wood type as the same block, so a build step adds the
              missing variants. Chests, signs, heads, banners, minions,
              holograms, item frames and mobs are drawn separately, since the
              game renders them as entities.
            </li>
            <li>
              <b>Feeling like the game: </b>walking uses Minecraft 1.8&apos;s
              movement and collision numbers, and chests open into the
              game&apos;s own screen, with item names, enchantments and lore in
              Portuguese, read from the 1.8 client.
            </li>
            <li>
              <b>Finding your island: </b>the nick lookup comes from the old
              databases: who created each island, who joined it, who left and
              who was kicked. A nick opens the island the player built the most
              on.
            </li>
            <li>
              <b>Keeping only what matters: </b>many players created an island
              and never came back. Comparing each island with the starter island
              of its era, and ignoring changes the game makes by itself like
              grass spreading, left 560,954 islands with more than 20 blocks
              changed by a player, about 20 GB.
            </li>
            <li>
              <b>Running for almost nothing: </b>a single small machine on
              Fly.io serves the site and the island files from an attached
              volume, and stops when nobody is using it.
            </li>
          </ul>
        </ProjectSection>
        <ProjectSection>
          <h2>Main takeaways</h2>
          <p>
            Skyblock taught me that the hard part of a game like this is
            distributed state. Splitting one game across dozens of short-lived
            servers worked because nothing was pinned to a machine: islands were
            files, routes were in Redis and one coordinator made the decisions.
            Adopting a file format designed for exactly our problem, instead of
            fighting Minecraft&apos;s own, saved us years of storage and backup
            pain.
          </p>
          <p>
            And the same decision paid off a second time. Because every island
            was a small, self-contained file, bringing almost a million of them
            back four years later took a parser, a renderer and a few weeks of
            work. It was good to finally have an answer for the players who kept
            asking to see their islands again.
          </p>
        </ProjectSection>
      </ProjectMain>
    </ProjectPageWrapper>
  );
}
