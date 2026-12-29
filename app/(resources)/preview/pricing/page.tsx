import { studioUrl } from "@/lib/studio-url";

export const metadata = {
  title: "Pricing · nullcuts",
  description: "On-device editing, export, and optional connected features in nullcuts Studio.",
  icons: { icon: "/assets/image-09.svg" },
};

const comparison = [
  ["Project formats", "16:9, 9:16, 1:1, and 4:5", "Formats carry over in linked blueprints."],
  ["Video export", "Up to 2160p on supported devices", "A linked project is rendered on your device."],
  [".cube LUTs", "Import a standalone 3D LUT up to 33³", "The grade is stored in the blueprint."],
  ["Depth captions", "On-device person segmentation", "Depth processing runs on the device."],
  ["Cited motion cards", "Create stat, quote, and map cards and add sources", "Optional footage search returns available rights metadata."],
  ["API, CLI, and MCP", "Available with a local API", "Available with authorized API access."],
];

export default function Page() {
  return (
    <main id="main" className="page-content marketing-page" tabIndex={-1}>
      <header className="page-title">
        <div>
          <h1>Pricing</h1>
          <p>Plan, edit, and export on your device without a subscription.</p>
        </div>
        <a className="button" href={studioUrl("/app/")}>Open Studio</a>
      </header>
      <div className="marketing-stack">
        <section aria-labelledby="plans">
          <h2 id="plans">What’s included</h2>
          <div className="marketing-grid">
            <article className="outline">
              <h3>On-device Studio</h3>
              <p>Open the sample film or start a project in your browser. Assemble a first cut, edit in Cutroom, and render on your device.</p>
            </article>
            <article className="outline">
              <h3>Connected workflows</h3>
              <p>Link projects to a workspace with authorized access. Connected sourcing and planning depend on the services available to your workspace.</p>
            </article>
          </div>
        </section>
        <section aria-labelledby="comparison">
          <h2 id="comparison">Local and connected features</h2>
          <div className="marketing-table-scroll" role="region" aria-labelledby="comparison" tabIndex={0}>
            <table className="marketing-table">
              <caption>Where each Studio feature runs</caption>
              <thead><tr><th scope="col">Feature</th><th scope="col">Local Studio</th><th scope="col">Connected workflows</th></tr></thead>
              <tbody>
                {comparison.map(([name, local, connected]) => <tr key={name}>
                  <th scope="row">{name}</th><td>{local}</td><td>{connected}</td>
                </tr>)}
              </tbody>
            </table>
          </div>
        </section>
        <section className="marketing-faq" aria-labelledby="billing">
          <h2 id="billing">Billing questions</h2>
          <details><summary>Does creating an account start a paid plan?</summary><p>Creating an account never starts a paid subscription.</p></details>
          <details id="credits"><summary>Do I need cloud credits to make a film?</summary><p>You can edit and render with your own media on your device without cloud credits.</p></details>
          <details><summary>Can I make a film using local tools?</summary><p>Yes. Start with the local planner, import footage you have permission to use, and render on your device.</p></details>
        </section>
      </div>
    </main>
  );
}
