import LegalLink from "@/components/LegalLink";
import { LegalDocument, privacyPath, supportEmail } from "../legal-document";

export const metadata = {
  title: "Terms of Service · nullcuts",
  description: "Proposed terms for the nullcuts Studio preview, including local projects, linked tools, footage rights, and publishing responsibilities.",
  icons: { icon: "/assets/image-09.svg" },
};

export default function Page() {
  return <LegalDocument
    kind="terms"
    intro="The proposed terms for making, editing, and exporting films in the nullcuts Studio preview."
    shortcuts={[
      { id: "content", title: "Your work", summary: "The material you bring and the films you make." },
      { id: "publishing", title: "Footage and output", summary: "Check licenses, credits, and claims before publishing." },
      { id: "account", title: "Studio access", summary: "Use the preview locally or connect an authorized API." },
    ]}
    sections={[
      {
        id: "scope",
        title: "About this preview",
        body: <>
          <p>nullcuts Studio is a browser-based workspace for planning, editing, and exporting films. These proposed terms cover the Studio preview and the linked tools available through it. This draft is for review.</p>
          <p>The <LegalLink href={privacyPath}>Privacy Policy</LegalLink> explains local storage and what information connected features receive.</p>
        </>,
      },
      {
        id: "account",
        title: "Accounts and access",
        body: <>
          <p>You can use the local workspace without creating a hosted account. Account and email actions shown in the preview are simulated. Linked projects require credentials accepted by the configured project API.</p>
          <p>Use credentials and permissions you are authorized to use. Keep tokens private and remove the connection from Studio when you finish using a shared browser.</p>
        </>,
      },
      {
        id: "content",
        title: "Your content and projects",
        body: <>
          <p>You retain the rights you have in the scripts, footage, narration, and other material you bring to Studio. When you use a connected feature, you authorize that feature to process the material you submit to perform the action you request.</p>
          <p>Only submit material you have permission to use. Check any confidentiality obligations and permissions covering identifiable people, voices, and private recordings before sending material to a connected feature or publishing it.</p>
        </>,
      },
      {
        id: "publishing",
        title: "Footage, AI, and publishing",
        body: <>
          <p>Footage and other material obtained from a library or another contributor remain subject to their original terms. Check the source license for the intended use and preserve required credits. A source link, an attribution entry, or a successful export does not grant additional rights.</p>
          <p>AI suggestions, editorial checks, and source matches are starting points. Review the actual footage and verify factual claims, captions, credits, and permissions before sharing a finished film.</p>
        </>,
      },
      {
        id: "use",
        title: "Acceptable use",
        body: <>
          <p>Use Studio for lawful work and respect other people’s rights. Do not use it to distribute unlawful or infringing material, make deceptive impersonations, access someone else’s project without permission, or interfere with Studio or its connected services.</p>
          <p>Respect the limits and terms of any connected tool or media provider you use with Studio.</p>
        </>,
      },
      {
        id: "billing",
        title: "Billing and the preview",
        body: <p>The Studio preview does not turn sign-up into a purchase or start a subscription. If paid plans become available, review the price, included usage, renewal terms, and cancellation or refund terms presented before purchase.</p>,
      },
      {
        id: "changes",
        title: "Availability and backups",
        body: <>
          <p>Preview features may change. Rendering depends on browser and device support, and connected tools depend on their configured services. Keep separate copies of your original media, blueprints, and exports that you need to retain.</p>
          <p>Nothing in this draft limits rights you have under applicable law.</p>
        </>,
      },
      {
        id: "contact",
        title: "Questions and rights concerns",
        body: <p>Email <a href={"mailto:" + supportEmail}>{supportEmail}</a> with questions about these terms or to report a rights concern. For a rights report, include the relevant material or link and describe the issue.</p>,
      },
    ]}
  />;
}
