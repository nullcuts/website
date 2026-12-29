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
              <p>Plan, edit, and export on your device without a subscription.</p>
            </div>
            <a className="button" href={studioUrl("/app")}>
              Open Studio
            </a>
          </div>
          <div className="sections">
            <section className="outline" id="plans">
              <h2>On-device Studio</h2>
              <p>
                Open the sample film or start a project in your browser. You can
                assemble a first cut, edit in Cutroom, and export on your device.
              </p>
            </section>
            <section className="outline" id="billing">
              <h2>Connected workflows</h2>
              <p>Link projects to a workspace with authorized access. Creating an account does not start a paid subscription.</p>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
