export const metadata = {
  title: "Terms of Service \u00b7 nullcuts",

  icons: { icon: "/assets/image-09.svg" },
};
export default function Page() {
  return (
    <>
      <main id="main">
        <div className="page-content">
          <div className="page-title">
            <div>
              <h1>Terms of Service</h1>
              <p>Draft outline for legal review.</p>
            </div>
          </div>
          <div className="sections">
            <section className="outline" id="account">
              <h2>Accounts and acceptable use</h2>
              <p>
                Account eligibility, responsibilities, and platform usage rules.
              </p>
            </section>
            <section className="outline" id="content">
              <h2>Content rights</h2>
              <p>
                Ownership of uploads and outputs, footage rights, and
                responsibilities when publishing.
              </p>
            </section>
            <section className="outline" id="billing">
              <h2>Billing and cancellation</h2>
              <p>Charges, credits, renewals, cancellations, and refunds.</p>
            </section>
            <section className="outline" id="changes">
              <h2>Service changes and contact</h2>
              <p>
                Updates to the terms, complaints, and how to reach Nullcuts.
              </p>
            </section>
          </div>
          <nav className="related-links" aria-label="Related actions">
            <a href="/preview/legal/privacy/">Privacy Policy</a>
            <a href="/preview/help/#contact">Contact support</a>
          </nav>
        </div>
      </main>
    </>
  );
}
