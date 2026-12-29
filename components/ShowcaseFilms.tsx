"use client";

import { useState } from "react";
import { studioUrl } from "@/lib/studio-url";

const formats = ["All", "16:9", "9:16", "1:1", "4:5"] as const;
type Format = typeof formats[number];

const films = [
  {
    title: "Above the blue",
    format: "16:9",
    runtime: "0:10",
    summary: "Space documentary study. Follow Earth’s cloud cover as it curves toward the dark edge of space.",
    poster: "/assets/image-01.jpg",
    video: "/assets/video-01.mp4",
    href: "/assets/video-01.mp4",
    action: "Open video",
  },
  {
    title: "City in motion",
    format: "16:9",
    runtime: "0:08",
    summary: "City portrait. Evening light cuts through a canyon of towers.",
    poster: "/assets/image-02.jpg",
    video: "/assets/video-02.mp4",
    href: "/assets/video-02.mp4",
    action: "Open video",
  },
  {
    title: "Into the alpine",
    format: "16:9",
    runtime: "0:09",
    summary: "Travel study. Follow the river from the pine forest to the distant snowfields.",
    poster: "/assets/image-03.jpg",
    video: "/assets/video-03.mp4",
    href: "/assets/video-03.mp4",
    action: "Open video",
  },
  {
    title: "The last train leaves Tokyo",
    format: "16:9",
    runtime: null,
    summary: "Concept still. A rainy street and a late-night platform set up the last train’s arrival.",
    poster: studioUrl("/workspace/the-last-train/cover.jpg"),
    video: null,
    href: studioUrl("/app/"),
    action: "Open Studio home",
  },
  {
    title: "The last light",
    format: "16:9",
    runtime: "0:33",
    summary: "Editable sample. Five beats move from orbit to city streets and mountains, ending on a quote card with narration and score.",
    poster: studioUrl("/reference/last-light-cover.jpg"),
    video: null,
    href: studioUrl("/app/projects/sample/editor/"),
    action: "Open in Cutroom",
  },
];

export default function ShowcaseFilms() {
  const [format, setFormat] = useState<Format>("All");
  const visible = format === "All" ? films : films.filter(film => film.format === format);

  return (
    <section aria-labelledby="showcase-films">
      <h2 id="showcase-films">Films and editable samples</h2>
      <fieldset className="showcase-filters">
        <legend>Filter by format</legend>
        {formats.map(option => (
          <label key={option}>
            <input type="radio" name="showcase-format" value={option} checked={format === option}
              onChange={() => setFormat(option)} />
            <span>{option}</span>
          </label>
        ))}
      </fieldset>
      <p className="marketing-result" role="status">{visible.length ? `${visible.length} ${visible.length === 1 ? "film" : "films"}` : `No films in ${format} yet.`}</p>
      <div className="marketing-grid">
        {visible.map(({ title, format, runtime, summary, poster, video, href, action }) => (
          <article key={title} className="outline film-card">
            {video
              ? <video controls playsInline preload="none" poster={poster} src={video} aria-label={title} />
              : <img src={poster} alt="" width="640" height="360" loading="lazy" />}
            <div className="film-copy">
              <h3>{title}</h3>
              <p className="marketing-meta">{format}{runtime && ` · ${runtime}`}</p>
              <p>{summary}</p>
              <a href={href} aria-label={`${action} — ${title}`}>{action}</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
