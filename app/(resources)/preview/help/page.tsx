export const metadata = {
  title: "Help center \u00b7 nullcuts",

  icons: { icon: "/assets/image-09.svg" },
};
import { studioUrl } from "@/lib/studio-url";
export default function Page() {
  return (
    <>
      <main id="main">
        <div className="page-content">
          <div className="page-title">
            <div>
              <h1>Help center</h1>
              <p>Find answers or reach the Nullcuts team.</p>
            </div>
          </div>
          <div className="sections">
            <section className="outline" id="getting-started">
              <h2>Getting started</h2>
              <p>
                See how a brief becomes a storyboard, an editable draft, and a
                finished export.
              </p>
            </section>
            <section className="outline" id="projects">
              <h2>Projects and exports</h2>
              <p>
                Resume from Projects. If a draft or export needs attention, open
                the project to see its status.
              </p>
            </section>
            <section className="outline" id="contact">
              <h2>Contact support</h2>
              <p>
                For a project issue, include its name and the step you were on.
              </p>
            </section>
          </div>
          <nav className="related-links" aria-label="Related actions">
            <a href={studioUrl("/app/")}>Workspace home</a>
            <a href="/preview/#studio">See how it works</a>
            <a href="mailto:hello@nullcuts.com">Email support</a>
          </nav>
        </div>
      </main>
    </>
  );
}
