import ShowcaseFilms from "@/components/ShowcaseFilms";
import { studioUrl } from "@/lib/studio-url";

export const metadata = {
  title: "Showcase · nullcuts",
  description: "Watch nullcuts film studies, open an editable sample, or start from a blueprint.",
};

const starters = [
  { title: "Explainer", format: "16:9", runtime: "1:00", structure: "Question → explanation → payoff" },
  { title: "City Documentary", format: "16:9", runtime: "1:30", structure: "Place → change → human detail" },
  { title: "Vertical Fact Short", format: "9:16", runtime: "0:30", structure: "Hook → evidence → reveal" },
  { title: "Quote & Map Breakdown", format: "16:9", runtime: "0:45", structure: "Set the scene with place and voice" },
];

export default function Page() {
  return (
    <main id="main" className="page-content marketing-page" tabIndex={-1}>
      <header className="page-title">
        <div>
          <h1>Showcase</h1>
          <p>Watch short film studies, explore an editable cut, and find a starting point for your own story.</p>
        </div>
      </header>
      <div className="marketing-stack">
        <ShowcaseFilms />
        <section aria-labelledby="showcase-blueprints">
          <h2 id="showcase-blueprints">Starter blueprints</h2>
          <p>Open the composer and choose a blueprint to load its script and format.</p>
          <div className="marketing-grid">
            {starters.map(({ title, format, runtime, structure }) => (
              <article className="outline" key={title}>
                <h3>{title}</h3>
                <p className="marketing-meta">{format} · {runtime}</p>
                <p>{structure}</p>
                <div className="marketing-actions">
                  <a href={studioUrl("/app/create/#create-starters")} aria-label={`Open in Cutroom to choose ${title}`}>Open in Cutroom</a>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="outline" aria-labelledby="showcase-start">
          <h2 id="showcase-start">Make your own film</h2>
          <div className="marketing-actions"><a className="button" href={studioUrl("/auth/sign-up/")}>Get started</a></div>
        </section>
      </div>
    </main>
  );
}
