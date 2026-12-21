import { studioUrl } from "@/lib/studio-url";

export default function Hero() {
  return (
    <>
      <section className="cutroom" aria-labelledby="hero-title">
        <div className="cut-copy">
          <p className="cut-eyebrow">Faceless video creation</p>
          <h1 id="hero-title">
            Ideas into <em>motion.</em>
          </h1>
          <p className="cut-description">
            Turn a brief into a faceless film. Choose the shots, shape the
            rhythm, and make the final cut.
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
        <div className="cut-table">
          <div className="stock-shadow" aria-hidden="true" />
          <div
            className="cut-stage"
            id="hero-reel"
            role="group"
            tabIndex={0}
            aria-label="Filmstrip. Tap a frame to play it, or use the arrow keys and Enter."
          >
            <div className="stock-fallback" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <canvas className="cut-canvas" aria-hidden="true" />
          </div>
          <div className="cut-controls">
            <div className="cut-caption">
              <small>Space documentary</small>
              <strong>Above the blue</strong>
            </div>
            <div className="cut-nav">
              <button
                type="button"
                hidden
                className="cut-motion"
                aria-label="Pause filmstrip motion"
                title="Pause filmstrip motion"
              >
                <svg>
                  <use href="#i-pause" />
                </svg>
              </button>
              <button
                type="button"
                className="cut-prev"
                aria-label="Previous film"
              >
                ‹
              </button>
              <span className="cut-count">01 / 03</span>
              <button type="button" className="cut-next" aria-label="Next film">
                ›
              </button>
            </div>
            <button type="button" className="cut-screen">
              <svg>
                <use href="#i-play" />
              </svg>
              <span>Play film</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
