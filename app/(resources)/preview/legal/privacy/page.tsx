import { LegalDocument, supportEmail } from "../legal-document";

export const metadata = {
  title: "Privacy Policy · nullcuts",
  description: "How the nullcuts Studio preview stores local films and handles data when you use linked projects, AI suggestions, or footage search.",
  icons: { icon: "/assets/image-09.svg" },
};

export default function Page() {
  return <LegalDocument
    kind="privacy"
    intro="Understand what stays in your browser, what leaves it when you connect a feature, and how to manage your information."
    shortcuts={[
      { id: "data", title: "On this device", summary: "Local drafts, original media, and Studio preferences." },
      { id: "processing", title: "Connected tools", summary: "What linked projects, AI suggestions, and footage search receive." },
      { id: "choices", title: "Your choices", summary: "Download, remove, or ask about your information." },
    ]}
    sections={[
      {
        id: "scope",
        title: "What this covers",
        body: <>
          <p>This notice describes the current nullcuts Studio preview, including local editing and optional connected tools. The preview sign-in, sign-up, verification, and password reset screens simulate account actions. They do not create hosted accounts or send account emails.</p>
          <p>If you contact support, the information you send is used to respond and investigate your request. Share only what is needed to explain the issue.</p>
        </>,
      },
      {
        id: "data",
        title: "What stays in your browser",
        body: <>
          <p>When you work locally, Studio saves project blueprints, imported originals, and media-library uploads in browser storage. A blueprint can contain your title, script, captions, scene notes, editing decisions, and references to media.</p>
          <p>Studio uses browser storage to remember your settings, such as theme, canvas and caption defaults, and the last film you opened. The local planner and local video render use your device. Your originals are not included when you download or sync a blueprint.</p>
          <p>A session cookie carries your light or dark theme to the legal pages you open from Studio.</p>
        </>,
      },
      {
        id: "processing",
        title: "What connected features send",
        body: <>
          <dl>
            <div>
              <dt>Linked projects</dt>
              <dd>When you create or save a linked project, Studio sends its blueprint to the configured project API. The API associates it with your authenticated identity and stores project revisions and timestamps so linked tools can retrieve your cut.</dd>
            </div>
            <div>
              <dt>AI suggestions</dt>
              <dd>If you choose the Groq planner, Studio sends your planning inputs to the connected planning service. The service sends scene text and scene IDs to Groq to suggest footage searches and editorial checks. You can choose the local planner to avoid that transfer. <a href="https://groq.com/privacy-policy">Groq privacy policy</a></dd>
            </div>
            <div>
              <dt>Footage search</dt>
              <dd>When you search for footage, Studio sends scene search information to the connected API, which uses search terms to query Wikimedia Commons. Previewing or retrieving an externally hosted clip may also contact its host. <a href="https://foundation.wikimedia.org/wiki/Policy:Privacy_policy">Wikimedia privacy policy</a></dd>
            </div>
          </dl>
        </>,
      },
      {
        id: "retention",
        title: "Storage and retention",
        body: <>
          <p>Local work remains available while the browser keeps the site data. Clearing that data, using a different browser profile, or losing the device can make local projects and originals unavailable. Files already downloaded to your device are separate.</p>
          <p>The linked project API stores saved revisions separately from browser data. Removing a local copy or clearing browser data does not remove those records. If you use an API run by another operator, ask that operator about its retention and deletion procedures.</p>
        </>,
      },
      {
        id: "choices",
        title: "Your privacy choices",
        body: <>
          <ul>
            <li>Download a project blueprint from Overview or Export. Keep a separate copy of any originals you need.</li>
            <li>Use Projects to remove local films and Media library to remove files from the device vault. A file can also be stored separately in an individual project.</li>
            <li>Remove the current Studio API connection in Security &amp; integrations. Studio stores the API token you enter for the current browser session.</li>
            <li>For information held by nullcuts, email us to ask about access, correction, or deletion. Requests are handled according to the information involved and applicable law.</li>
          </ul>
        </>,
      },
      {
        id: "contact",
        title: "Contact",
        body: <p>For privacy questions or requests, email <a href={"mailto:" + supportEmail}>{supportEmail}</a>. Keep API tokens and passwords out of your message.</p>,
      },
    ]}
  />;
}
