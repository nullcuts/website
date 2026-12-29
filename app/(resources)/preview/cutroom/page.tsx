import { studioUrl } from "@/lib/studio-url";

export const metadata = {
  title: "Cutroom · nullcuts",
  description: "Edit a faceless film in the browser, from script and narration to a local export.",
};

const features = [
  {
    eyebrow: "Timeline",
    title: "Time picture and narration independently",
    description: "Trim the source, place the shot in the cut, and time the narration on its own track.",
    details: [
      "Trim a clip at either edge or slip the source while keeping its position on the timeline.",
      "Start the next narration before the picture changes for a J-cut. Carry the previous narration over the next shot for an L-cut.",
    ],
  },
  {
    eyebrow: "Planning",
    title: "Turn a script into an editable plan",
    description: "Plan visual beats and caption timing from a script or timed subtitles. Review the plan before you apply it to the timeline.",
    details: [
      "Review footage search queries and factual checks for each beat.",
      "Use stat, quote, and map cards. Add a source to each card and verify its claims before publishing.",
    ],
  },
  {
    eyebrow: "Captions",
    title: "Put captions behind a subject",
    description: "For eligible footage, Cutroom uses on-device MediaPipe person segmentation to draw captions behind the subject.",
    details: [
      "Enable Behind subject while paused. Use Show matte to inspect the mask.",
      "Hold Compare foreground to see the caption in front. Choose Preserve readability or Full occlusion.",
    ],
  },
  {
    eyebrow: "Color and sound",
    title: "Grade the picture and shape the mix",
    description: "Use live WebGL SDR grading to adjust exposure, white balance, saturation, and grain. Preview the soundtrack on the same timeline.",
    details: [
      "Import a standalone 3D .cube LUT up to 33³ and check the RGB histogram.",
      "Duck the music bed under narration. Use mute and solo to audition tracks.",
    ],
  },
  {
    eyebrow: "Delivery",
    title: "Frame for your format and export on-device",
    description: "Work in 16:9, 9:16, 1:1, or 4:5. Use safe-area guides to keep titles and captions clear of the edges.",
    details: [
      "Render with WebCodecs at up to 2160p in a supported browser. The app checks device support and shows the exact output dimensions.",
      "Imported originals stay on the device for local editing and export.",
    ],
  },
];

export default function Page() {
  return (
    <main id="main" className="page-content marketing-page" tabIndex={-1}>
      <header className="page-title">
        <div>
          <h1>Cutroom</h1>
          <p>Shape a faceless film from a script or voiceover in your browser, from the first cut to export.</p>
          <div className="marketing-actions">
            <a className="button" href={studioUrl("/auth/sign-up/")}>Get started</a>
            <a href="/preview/showcase/">Browse the showcase</a>
          </div>
        </div>
      </header>
      <div className="marketing-stack">
        {features.map(({ eyebrow, title, description, details }) => (
          <section className="outline feature-section" key={title}>
            <div>
              <p className="marketing-eyebrow">{eyebrow}</p>
              <h2>{title}</h2>
              <p>{description}</p>
              <ul>{details.map(detail => <li key={detail}>{detail}</li>)}</ul>
            </div>
            <div className="media-placeholder" aria-hidden="true">Demo frame</div>
          </section>
        ))}
        <section className="outline" aria-labelledby="cutroom-workflow">
          <h2 id="cutroom-workflow">From brief to export</h2>
          <ol className="workflow-strip">
            <li>Brief, Script, or Voiceover + SRT</li>
            <li>First cut</li>
            <li>Cutroom</li>
            <li>Local export</li>
          </ol>
        </section>
        <section className="outline" aria-labelledby="open-cutroom">
          <h2 id="open-cutroom">Open an editable film</h2>
          <p>Explore the cuts, narration, captions, and finishing choices in <em>The last light</em>.</p>
          <div className="marketing-actions">
            <a className="button" href={studioUrl("/app/projects/sample/editor/")}>Open the sample in Cutroom</a>
          </div>
        </section>
      </div>
    </main>
  );
}
