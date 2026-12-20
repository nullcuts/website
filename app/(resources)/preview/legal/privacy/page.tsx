export const metadata = {
  title: "Privacy Policy \u00b7 nullcuts",

  icons: { icon: "/assets/image-09.svg" },
};
export default function Page() {
  return (
    <>
      <main id="main">
        <div className="page-content">
          <div className="page-title">
            <div>
              <h1>Privacy Policy</h1>
              <p>Draft outline for legal review.</p>
            </div>
          </div>
          <div className="sections">
            <section className="outline" id="data">
              <h2>Information collected</h2>
              <p>
                Account, billing, project, and usage data, including uploaded
                footage and scripts.
              </p>
            </section>
            <section className="outline" id="processing">
              <h2>How data is used</h2>
              <p>
                Project processing, service providers, analytics, and support.
              </p>
            </section>
            <section className="outline" id="retention">
              <h2>Storage and retention</h2>
              <p>
                Where data lives and how long uploads, exports, and account
                records are retained.
              </p>
            </section>
            <section className="outline" id="choices">
              <h2>Cookies and privacy choices</h2>
              <p>
                Session and analytics cookies, requests to access or delete
                data, and privacy contact.
              </p>
            </section>
          </div>
          <nav className="related-links" aria-label="Related actions">
            <a href="/preview/legal/terms/">Terms of Service</a>
            <a href="/preview/help/#contact">Contact support</a>
          </nav>
        </div>
      </main>
    </>
  );
}
