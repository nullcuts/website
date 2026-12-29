import { studioUrl } from "@/lib/studio-url";

export default function Hero() {
  return (
    <section className="cutroom" aria-labelledby="hero-title">
      <div className="cut-copy">
        <h1 id="hero-title">
          Ideas into <em>motion.</em>
        </h1>
        <div className="cut-intro">
          <p className="cut-description">
            Make a faceless film from an idea, script, or voiceover. Shape the shots, timing, and captions in Cutroom.
          </p>
          <div className="cut-actions">
            <a className="cut-start" href={studioUrl("/auth/sign-up/")}>
              Get started
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path
                  d="M4 10h11m-5-5 5 5-5 5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
            </a>
            <a className="guide-link" href="#briefs">Explore story briefs</a>
          </div>
        </div>
      </div>
      <figure className="cut-table">
        <div className="stock-shadow" aria-hidden="true" />
        <div
          className="cut-stage"
          id="hero-reel"
          role="group"
          tabIndex={0}
          aria-label="Sample film reel. Drag or use the arrow keys to switch films. Press Enter to play."
        >
          <div className="stock-fallback" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <canvas className="cut-canvas" aria-hidden="true" />
        </div>
        <figcaption className="cut-controls">
          <div className="cut-caption">
            <strong>Above the blue</strong>
            <small>Space documentary</small>
          </div>
          <div className="cut-nav">
            <button
              type="button"
              hidden
              className="cut-motion"
              aria-label="Pause filmstrip motion"
              title="Pause filmstrip motion"
            >
              <svg aria-hidden="true">
                <use href="#i-pause" />
              </svg>
            </button>
            <button type="button" className="cut-prev" aria-label="Previous film">
              <span aria-hidden="true" />
            </button>
            <span className="cut-count">01 / 03</span>
            <button type="button" className="cut-next" aria-label="Next film">
              <span aria-hidden="true" />
            </button>
          </div>
          <button type="button" className="cut-screen">
            <svg aria-hidden="true">
              <use href="#i-play" />
            </svg>
            <span>Play film</span>
          </button>
        </figcaption>
      </figure>
    </section>
  );
}
