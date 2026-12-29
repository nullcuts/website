import { studioUrl } from "@/lib/studio-url";

export const metadata = {
  title: "Developers · nullcuts",
  description: "Connect to nullcuts with MCP, the CLI, TypeScript SDK, or the project API.",
};

const contents = [
  ["mcp", "MCP"],
  ["cli", "CLI"],
  ["sdk", "SDK"],
  ["api", "API"],
  ["blueprint", "Blueprint Schema"],
] as const;

const mcpConfig = JSON.stringify({
  mcpServers: {
    nullcuts: {
      command: "node",
      args: ["/absolute/path/to/nullcuts/packages/mcp/dist/stdio.js"],
      env: {
        NULLCUTS_API_URL: "http://127.0.0.1:4100",
        NULLCUTS_STUDIO_URL: "http://127.0.0.1:3000",
      },
    },
  },
}, null, 2);

const tools = [
  ["get_api_health", "Check the API connection."],
  ["list_projects", "List accessible projects and their revisions."],
  ["create_project", "Start a project with a title and optional script."],
  ["get_project", "Read the current revision and a page of shots."],
  ["inspect_segment", "Read the picture, narration, captions, and rights at a timeline position."],
  ["generate_edit_plan", "Generate a shot and caption plan from a script and optional timed subtitles."],
  ["search_footage", "Rank licensed footage for scene briefs."],
  ["apply_edit_batch", "Apply a batch of edits against the current project revision."],
];

const cliCommands = [
  "nullcuts health",
  "nullcuts doctor",
  "nullcuts login --file -",
  "nullcuts project list",
  "nullcuts project inspect PROJECT_ID TIMELINE_MS",
  "nullcuts project open PROJECT_ID",
  "nullcuts export PROJECT_ID --variant 16:9 --resolution 720 --fps 30",
].join("\n");

const sdkExample = `import { createClient } from "@nullcuts/sdk";

const client = createClient({ baseUrl: "http://127.0.0.1:4100" });
const capabilities = await client.capabilities();

console.log(capabilities);`;

const routes = [
  ["GET /health", "Check service availability."],
  ["GET /v1/openapi.json", "Read the API contract."],
  ["GET /v1/capabilities", "Check supported operations and limits."],
  ["GET, POST /v1/projects", "List projects or create a project."],
  ["GET, PUT /v1/projects/{projectId}", "Read a project or save a blueprint snapshot."],
  ["POST /v1/projects/{projectId}/transactions/apply", "Apply approved changes against the current revision."],
  ["POST /v1/footage/rank", "Rank licensed candidates for scene briefs."],
  ["POST /v1/footage/resolve", "Recheck the identity, rights, and revision of a footage source."],
  ["POST /mcp", "Send authenticated Streamable HTTP requests to the API."],
];

export default function Page() {
  return (
    <main id="main" className="page-content marketing-page" tabIndex={-1}>
      <header className="page-title">
        <div><h1>Developers</h1><p>Plan a cut, source footage, and hand an editable project to Studio from your terminal, code, or an MCP client.</p></div>
      </header>
      <nav className="developer-nav" aria-label="On this page">
        {contents.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
      </nav>
      <div className="marketing-stack developer-content">
        <section id="mcp" className="outline" aria-labelledby="mcp-title">
          <h2 id="mcp-title">MCP server</h2>
          <p><code>@nullcuts/mcp</code> registers the <code>nullcuts-mcp</code> executable. In a checkout, build the package and run <code>packages/mcp/dist/stdio.js</code> with Node.</p>
          <h3>Local stdio configuration</h3>
          <pre><code>{mcpConfig}</code></pre>
          <p>The local registry manifest uses <code>io.github.nullcuts/nullcuts</code>. The package is currently unpublished. A hosted deployment can expose Streamable HTTP at its HTTPS <code>/mcp</code> endpoint.</p>
          <h3>Tools</h3>
          <dl className="marketing-definitions">
            {tools.map(([name, detail]) => <div key={name}><dt><code>{name}</code></dt><dd>{detail}</dd></div>)}
          </dl>
          <p>Use <code>resources/list</code> to discover authorized resources. A read-only blueprint uses <code>nullcuts://workspaces/&#123;workspaceId&#125;/projects/&#123;projectId&#125;/blueprint</code>.</p>
        </section>
        <section id="cli" className="outline" aria-labelledby="cli-title">
          <h2 id="cli-title">CLI</h2>
          <p>Run <code>node packages/cli/cli.mjs --help</code> from a checkout. Once the <code>nullcuts</code> package is published, <code>npx nullcuts --help</code> shows the same commands.</p>
          <pre><code>{cliCommands}</code></pre>
          <p>Point <code>NULLCUTS_API_URL</code> and <code>NULLCUTS_STUDIO_URL</code> at your services. Version 2 export hands off to a compatible Studio device. Use the CLI README for the legacy local runner limits and the approved file mapping options.</p>
        </section>
        <section id="sdk" className="outline" aria-labelledby="sdk-title">
          <h2 id="sdk-title">TypeScript SDK</h2>
          <p><code>@nullcuts/sdk</code> exports <code>createClient</code>, <code>NullcutsError</code>, and <code>inspectProject</code>, plus client and project types.</p>
          <h3>Check API capabilities</h3>
          <pre><code>{sdkExample}</code></pre>
          <p>Use a scoped session or integration key for private project operations. Use the latest project revision for edits and reuse a retry key only for the same write payload.</p>
        </section>
        <section id="api" className="outline" aria-labelledby="api-title">
          <h2 id="api-title">API</h2>
          <p>The local API runs on <code>127.0.0.1:4100</code> by default. It handles project revisions, planning, and footage sourcing. Local video and audio originals are referenced by the project.</p>
          <dl className="marketing-definitions">
            {routes.map(([route, detail]) => <div key={route}><dt><code>{route}</code></dt><dd>{detail}</dd></div>)}
          </dl>
          <p>Project writes require an <code>Idempotency-Key</code>. A stale revision returns a conflict so you can read the latest project before applying edits again.</p>
        </section>
        <section id="blueprint" className="outline" aria-labelledby="blueprint-title">
          <h2 id="blueprint-title">Blueprint Schema</h2>
          <p><code>@nullcuts/core</code> validates current version 2 blueprints and compatible version 1 projects.</p>
          <ul>
            <li><code>id</code>, <code>title</code>, and <code>script</code> identify the project and its editorial text.</li>
            <li>Output variants record framing in version 2. Version 1 uses <code>safeZone</code> and <code>aspectRatio</code>.</li>
            <li>Version 2 describes tracks and their picture and audio placements. Version 1 separates <code>visuals</code> and <code>narration</code>.</li>
            <li>Media references and finishing settings travel with the blueprint. Keep original media available on the editing device.</li>
          </ul>
        </section>
        <section className="outline" aria-labelledby="developer-access">
          <h2 id="developer-access">Keys and OAuth</h2>
          <p>Create a scoped integration key in Studio. The CLI can exchange the key from standard input using <code>nullcuts login --file -</code>. OAuth discovery depends on the deployment.</p>
          <div className="marketing-actions">
            <a className="button" href={studioUrl("/account#security")}>Security &amp; integrations</a>
          </div>
        </section>
      </div>
    </main>
  );
}
