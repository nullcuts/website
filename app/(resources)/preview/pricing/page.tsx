export const metadata = {
  title: "Pricing \u00b7 nullcuts",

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
              <h1>Pricing</h1>
              <p>Find a plan that fits how often you publish.</p>
            </div>
            <a className="button" href={studioUrl("/auth/sign-up/")}>
              Get started
            </a>
          </div>
          <div className="sections">
            <section className="outline" id="plans">
              <h2>Plans</h2>
              <p>
                Compare included video credits, export quality, and project
                limits. Plan names and prices are pending.
              </p>
            </section>
            <section className="outline" id="credits">
              <h2>How credits work</h2>
              <p>
                Show the credit estimate on the video plan before asking the
                creator to start production.
              </p>
            </section>
            <section className="outline" id="billing">
              <h2>Billing questions</h2>
              <p>
                Explain renewal, plan changes, and what happens when credits run
                out.
              </p>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
