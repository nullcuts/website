import { studioHelpUrl, studioUrl } from "@/lib/studio-url";
import styles from "./studio-guide.module.css";

const steps = [
  {
    title: "Start with a brief",
    detail: "Bring an idea, a script, or a voiceover. Choose your format and use Studio to assemble a first cut you can edit.",
  },
  {
    title: "Shape it in Cutroom",
    detail: "Swap shots, trim your scenes, and adjust the captions and narration on the timeline.",
  },
  {
    title: "Export your film",
    detail: "Review the cut, check your credits, and render on your device. Download captions or the script separately when you need them.",
  },
];

const questions = [
  {
    question: "Can I try Studio before creating an account?",
    answer: <>Yes. <a href={studioUrl("/app/projects/sample/editor/")}>Open the sample film</a> to explore Cutroom, or <a href={studioUrl("/app/create")}>start a film</a> in the local workspace.</>,
  },
  {
    question: "Can I bring my own footage or narration?",
    answer: <>Yes. Import your own footage in Cutroom. If you already have a recording or subtitles, start with Voiceover + SRT to carry your timing into the draft.</>,
  },
  {
    question: "Where are my projects saved?",
    answer: <>Local projects are saved in your browser on this device. You can download a project blueprint and keep a separate copy of your original files. Linked projects use the API you connect.</>,
  },
  {
    question: "What can I export?",
    answer: <>Render a video in a supported browser. You can also download SRT or VTT subtitles when your cut has captions, along with your script and credits.</>,
  },
  {
    question: "Are paid plans available?",
    answer: <>The local Studio preview is available to try. Paid plans and pricing are pending. <a href="/preview/pricing/">See current preview access.</a></>,
  },
];

export function StudioWorkflow() {
  return (
    <section className={styles.workflow} id="how-it-works" aria-labelledby="workflow-title">
      <div className={`wrap ${styles.inner}`}>
        <h2 id="workflow-title">Make your first cut.</h2>
        <ol className={styles.steps}>
          {steps.map(({ title, detail }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function StudioFaq() {
  return (
    <section className={styles.faq} id="faq" aria-labelledby="faq-title">
      <div className={`wrap ${styles.inner} ${styles.faqLayout}`}>
        <header>
          <h2 id="faq-title">Common questions.</h2>
          <a className="guide-link" href={studioHelpUrl}>Visit the Help center <span aria-hidden="true">→</span></a>
        </header>
        <div className={styles.questions}>
          {questions.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}<span className={styles.indicator} aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
