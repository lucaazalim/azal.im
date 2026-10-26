import PageHeaderDescription from "@/app/_components/header/PageHeaderDescription";
import PageHeaderTitle from "@/app/_components/header/PageHeaderTitle";
import { BASE_URL, ROUTES } from "@/lib/constants";
import { Metadata } from "next";
import MacOSImageFrame from "../../_components/MacOSImageFrame";
import ProjectMain from "../_components/ProjectMain";
import ProjectPageHeader from "../_components/ProjectPageHeader";
import ProjectPageWrapper from "../_components/ProjectPageWrapper";
import ProjectSection from "../_components/ProjectSection";

export const metadata: Metadata = {
  title: "DataPilot",
  description:
    "A self-hosted web app for exploring, editing and monitoring PostgreSQL databases, with an AI assistant that answers questions by running read-only queries.",
  openGraph: {
    title: "DataPilot - Luca Azalim",
    description:
      "A self-hosted web app for exploring, editing and monitoring PostgreSQL databases, with an AI assistant that answers questions by running read-only queries.",
    url: BASE_URL + ROUTES.projects("datapilot"),
    type: "website",
  },
  twitter: {
    title: "DataPilot - Luca Azalim",
    description:
      "A self-hosted web app for exploring, editing and monitoring PostgreSQL databases, with an AI assistant that answers questions by running read-only queries.",
  },
};

export default function Page() {
  return (
    <ProjectPageWrapper>
      <ProjectPageHeader>
        <PageHeaderTitle>DataPilot</PageHeaderTitle>
        <PageHeaderDescription>
          Ask your PostgreSQL database a question in plain language, and see
          exactly how it was answered.
        </PageHeaderDescription>
      </ProjectPageHeader>
      <ProjectMain>
        <ProjectSection>
          <h2>Summary</h2>
          <p>
            DataPilot is the capstone project (TCC) of my Software Engineering
            degree at PUC Minas, built with Arthur Ferreira Costa. It is a
            self-hosted web app that lets both technical and non-technical
            people explore, edit and monitor data in PostgreSQL databases. It
            combines a spreadsheet-like data editor, Pilot, an AI assistant that
            answers questions by reading the schema and running read-only
            queries, and dashboards that keep the answers to recurring questions
            in view.
          </p>
          <p>
            The source code isn&apos;t public yet, but DataPilot will be
            released as open source soon.
          </p>
          <div className="flex justify-between gap-5">
            <div>
              <h4>PERIOD</h4>
              2026
            </div>
            <div>
              <h4>STACK</h4>
              <ul>
                <li>React</li>
                <li>Fastify</li>
                <li>tRPC</li>
                <li>PostgreSQL</li>
                <li>AI SDK</li>
              </ul>
            </div>
            <div>
              <h4>TEAM</h4>
              <ul>
                <li>Luca Azalim</li>
                <li>Arthur Ferreira Costa</li>
              </ul>
            </div>
          </div>
        </ProjectSection>
        <MacOSImageFrame
          src="/projects/datapilot/1.png"
          alt="Editing a table in the data grid"
          width={1440}
          height={900}
        />
        <ProjectSection>
          <h2>Motivation</h2>
          <p>
            In most companies, the people who need answers from a database are
            not the people who can write SQL. Product managers and business
            users end up asking a developer for every number, and the tools
            developers use (pgAdmin, DBeaver, DataGrip) are built for database
            administration, not for someone who just wants to look at the data.
          </p>
          <p>
            We wanted a single place where anyone with access can browse and
            edit data as comfortably as in a spreadsheet, ask questions in plain
            language, and keep the answers they check every week on a dashboard,
            all running on the organization&apos;s own infrastructure.
          </p>
          <h2>What it does</h2>
          <ul>
            <li>
              <b>Explore: </b>Browse schemas and every object in them (tables,
              views, functions, indexes, sequences, types), open several in
              tabs, follow foreign keys from one row to another, and see each
              schema as an entity-relationship diagram.
            </li>
            <li>
              <b>Edit: </b>Insert, update and delete rows in a spreadsheet-like
              grid, batch changes before saving, undo and redo them, and get
              warned when someone else changed the same row in the meantime.
            </li>
            <li>
              <b>Ask: </b>Chat with Pilot about any database you can access.
              Every query it runs is shown with its result, and it explains and
              summarizes what it found.
            </li>
            <li>
              <b>Monitor: </b>Build dashboards with KPI, table, bar, line, area
              and pie panels, either by hand or by asking Pilot, with time
              ranges, variables, automatic refresh and version history.
            </li>
            <li>
              <b>Administer: </b>Invite users with one-time links, sign in with
              passkeys, choose which databases each user can access, bring your
              own AI provider keys, and review an audit log and token usage.
            </li>
          </ul>
        </ProjectSection>
        <MacOSImageFrame
          src="/projects/datapilot/2.png"
          alt="Pilot answering a question with the query it ran"
          width={1440}
          height={900}
        />
        <ProjectSection>
          <h2>Challenge: letting an AI query real data safely</h2>
          <p>
            Pointing a language model at a production database is only useful if
            people can trust what it does. We set two rules early on: Pilot
            never changes data on its own, and the user can always see how an
            answer was reached.
          </p>
          <ul>
            <li>
              <b>Read-only by construction: </b>Pilot works through a small set
              of tools: list the databases, describe tables, run a query. Every
              query runs inside a PostgreSQL <code>READ ONLY</code> transaction
              that is always rolled back, with a statement timeout, so even a
              query that tries to write fails in the database itself instead of
              relying on the model to behave.
            </li>
            <li>
              <b>Nothing hidden: </b>Each query is shown in the chat with its
              SQL, its purpose, the rows it returned and how long it took. When
              someone asks for a change, Pilot writes the SQL for them to review
              and run themselves.
            </li>
            <li>
              <b>Grounded in context: </b>Pilot reads the schema, the native
              PostgreSQL comments and notes that administrators write about
              tables and columns, so it can learn, for example, that{" "}
              <code>status = 3</code> means &quot;shipped&quot; instead of
              guessing.
            </li>
            <li>
              <b>Bring your own key: </b>Administrators register their own
              OpenAI, Anthropic, Google or Mistral keys, with failover between
              keys, and choose which models users can pick. Every turn records
              the tokens it used, per user, model and day.
            </li>
          </ul>
        </ProjectSection>
        <MacOSImageFrame
          src="/projects/datapilot/3.png"
          alt="A dashboard with KPI, chart and table panels"
          width={1440}
          height={900}
        />
        <ProjectSection>
          <h2>Challenge: keeping the app and the data apart</h2>
          <p>
            DataPilot has its own PostgreSQL database for users, passkeys,
            permissions, conversations and dashboards, and connects to any
            number of separate &quot;guest&quot; databases that hold the data
            people actually work with. Keeping the two strictly apart shaped a
            lot of the design: guest credentials are encrypted at rest, each
            user only sees the guest databases they were granted, and DataPilot
            never issues schema changes of its own. What a user can do in the
            SQL editor is decided by the database credentials the administrator
            registered, not by DataPilot.
          </p>
        </ProjectSection>
        <ProjectSection>
          <h2>Main takeaways</h2>
          <p>
            DataPilot was the largest project of my degree, and it taught me
            that putting AI into a product is mostly about the boundaries around
            it: what it can touch, what it shows, and what stays with the user.
            Writing the vision document, use cases and acceptance tests
            alongside the code also kept two people moving in the same direction
            for months.
          </p>
        </ProjectSection>
      </ProjectMain>
    </ProjectPageWrapper>
  );
}
