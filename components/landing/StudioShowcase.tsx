import type { CSSProperties } from "react";
import { studioUrl } from "@/lib/studio-url";
export default function StudioShowcase() {
  return (
    <>
      <section
        id="studio"
        className="studio-showcase"
        aria-labelledby="studio-showcase-title"
        data-backdrop="noir"
        data-aspect="16:9"
      >
        <header className="showcase-intro">
          <p className="showcase-kicker">
            <img src="/assets/image-09.svg" width="18" height="16" alt="" />{" "}
            Inside nullcuts Studio
          </p>
          <h2 id="studio-showcase-title">
            From idea to <em>final cut.</em>
          </h2>
          <p className="showcase-subtitle">
            Set a brief, shape every scene, and export a finished faceless film
            from one timeline.
          </p>
          <a
            className="showcase-link"
            href={studioUrl("/app/projects/sample/editor/")}
          >
            Open the sample film{" "}
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path
                d="M4 10h11m-5-5 5 5-5 5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </a>
        </header>
        <div className="showcase-scroll">
          <div className="showcase-pin">
            <div className="showcase-edge-ruler" aria-hidden="true">
              <canvas className="showcase-edge-canvas" />
            </div>
            <div className="showcase-layout">
              <div className="showcase-stage">
                <div className="showcase-theater">
                  <div className="studio-camera-rig">
                    <div
                      className="studio-app"
                      role="region"
                      aria-label="nullcuts Studio interactive preview"
                    >
                      <header className="sa-topbar">
                        <div className="sa-top-left">
                          <span className="sa-brand">
                            <img
                              src="/assets/image-09.svg"
                              width="16"
                              height="15"
                              alt=""
                            />
                            <strong>nullcuts</strong>
                          </span>
                          <span
                            className="sa-project-pill"
                            data-project-name=""
                          >
                            City after dark
                          </span>
                        </div>
                        <div
                          className="sa-top-center"
                          role="group"
                          aria-label="Frame aspect ratio"
                        >
                          <button
                            type="button"
                            className="sa-pill"
                            data-aspect-btn="16:9"
                            aria-pressed="true"
                          >
                            16:9
                          </button>
                          <button
                            type="button"
                            className="sa-pill"
                            data-aspect-btn="9:16"
                            aria-pressed="false"
                          >
                            9:16
                          </button>
                          <button
                            type="button"
                            className="sa-pill"
                            data-aspect-btn="1:1"
                            aria-pressed="false"
                          >
                            1:1
                          </button>
                          <button
                            type="button"
                            className="sa-pill"
                            data-aspect-btn="4:5"
                            aria-pressed="false"
                          >
                            4:5
                          </button>
                          <span className="sa-sep" aria-hidden="true" />
                          <span className="sa-fps">24 FPS</span>
                        </div>
                        <div className="sa-top-right">
                          <span className="sa-status-dot" aria-hidden="true" />
                          <span className="sa-draft-tag">Draft saved</span>
                          <a
                            className="sa-export-btn"
                            href={studioUrl("/app/projects/sample/export/")}
                          >
                            Export
                          </a>
                        </div>
                      </header>

                      <div className="sa-workspace">
                        <aside
                          className="sa-sidebar"
                          aria-label="Story library"
                        >
                          <div
                            className="sa-tabs"
                            role="tablist"
                            aria-label="Workspace panels"
                          >
                            <span className="sa-tab is-active">Library</span>
                            <span className="sa-tab">Media</span>
                            <span className="sa-tab">Briefs</span>
                          </div>
                          <div className="sa-lib-head">
                            <strong>Story presets</strong>
                            <span>04</span>
                          </div>
                          <div className="sa-search" aria-hidden="true">
                            <svg viewBox="0 0 16 16">
                              <circle
                                cx="7"
                                cy="7"
                                r="4.5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.3"
                              />
                              <path
                                d="m10.5 10.5 3 3"
                                stroke="currentColor"
                                strokeWidth="1.3"
                                strokeLinecap="round"
                              />
                            </svg>
                            <span>Search scenes…</span>
                          </div>
                          <div className="sa-chips" aria-hidden="true">
                            <span className="is-active">All</span>
                            <span>City</span>
                            <span>Nature</span>
                            <span>Space</span>
                          </div>
                          <div
                            className="sa-preset-grid"
                            role="group"
                            aria-label="Choose a sample project"
                          >
                            <button
                              type="button"
                              className="sa-preset"
                              data-preset="0"
                              aria-pressed="true"
                            >
                              <span className="sa-preset-thumb">
                                <img src="/assets/image-02.jpg" alt="" />
                                <span className="sa-preset-badge">In use</span>
                              </span>
                              <strong>City after dark</strong>
                              <small>3 scenes · 4:00</small>
                            </button>
                            <button
                              type="button"
                              className="sa-preset"
                              data-preset="1"
                              aria-pressed="false"
                            >
                              <span className="sa-preset-thumb">
                                <img src="/assets/image-01.jpg" alt="" />
                                <span className="sa-preset-badge" hidden>
                                  In use
                                </span>
                              </span>
                              <strong>Above the blue</strong>
                              <small>3 scenes · 3:20</small>
                            </button>
                            <button
                              type="button"
                              className="sa-preset"
                              data-preset="2"
                              aria-pressed="false"
                            >
                              <span className="sa-preset-thumb">
                                <img src="/assets/image-03.jpg" alt="" />
                                <span className="sa-preset-badge" hidden>
                                  In use
                                </span>
                              </span>
                              <strong>Into the alpine</strong>
                              <small>3 scenes · 3:45</small>
                            </button>
                            <button
                              type="button"
                              className="sa-preset"
                              data-preset="3"
                              aria-pressed="false"
                            >
                              <span className="sa-preset-thumb">
                                <img src="/assets/image-05.jpg" alt="" />
                                <span className="sa-preset-badge" hidden>
                                  In use
                                </span>
                              </span>
                              <strong>Beneath canopy</strong>
                              <small>3 scenes · 3:10</small>
                            </button>
                          </div>
                        </aside>

                        <div className="sa-center">
                          <div className="sa-canvas-well">
                            <div className="sa-stage-frame">
                              <div
                                className="sa-backdrop sa-wipe-base"
                                aria-hidden="true"
                              />
                              <div
                                className="sa-wipe-layer sa-wipe-paper"
                                aria-hidden="true"
                              />
                              <div
                                className="sa-wipe-layer sa-wipe-slate"
                                aria-hidden="true"
                              />
                              <div
                                className="sa-wipe-layer sa-wipe-terracotta"
                                aria-hidden="true"
                              />
                              <div
                                className="sa-wipe-layer sa-wipe-final"
                                aria-hidden="true"
                              />

                              <div className="sa-cards" aria-hidden="true">
                                <figure className="sa-card" data-card="0">
                                  <img
                                    data-card-img="0"
                                    src="/assets/image-02.jpg"
                                    alt=""
                                  />
                                </figure>
                                <figure className="sa-card" data-card="1">
                                  <img
                                    data-card-img="1"
                                    src="/assets/image-10.jpg"
                                    alt=""
                                  />
                                </figure>
                                <figure className="sa-card" data-card="2">
                                  <img
                                    data-card-img="2"
                                    src="/assets/image-08.webp"
                                    alt=""
                                  />
                                </figure>
                                <figure className="sa-card" data-card="3">
                                  <img
                                    data-card-img="3"
                                    src="/assets/image-01.jpg"
                                    alt=""
                                  />
                                </figure>
                                <figure className="sa-card" data-card="4">
                                  <img
                                    data-card-img="4"
                                    src="/assets/image-03.jpg"
                                    alt=""
                                  />
                                </figure>
                                <figure className="sa-card" data-card="5">
                                  <img
                                    data-card-img="5"
                                    src="/assets/image-05.jpg"
                                    alt=""
                                  />
                                </figure>
                              </div>

                              <video
                                className="sa-video"
                                muted
                                loop
                                playsInline
                                preload="none"
                                poster="/assets/image-02.jpg"
                                aria-hidden="true"
                              />

                              <div className="sa-type-layer" aria-hidden="true">
                                <div className="sa-type-kicker">
                                  <span className="sa-type-line" />
                                  <span data-scene-label="">
                                    SCENE 01 · THE LAST LIGHT
                                  </span>
                                </div>
                                <div className="sa-type-title-stack">
                                  <div
                                    className="sa-type-title sa-type-title--light"
                                    data-film-headline="light"
                                  >
                                    City after dark
                                  </div>
                                  <div
                                    className="sa-type-title sa-type-title--dark"
                                    data-film-headline="dark"
                                  >
                                    City after dark
                                  </div>
                                </div>
                                <div
                                  className="sa-caption-pill"
                                  data-film-caption=""
                                >
                                  Evening light cuts through a canyon of towers.
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="sa-transport">
                            <div className="sa-transport-left">
                              <button
                                type="button"
                                className="sa-play-btn"
                                data-studio-play=""
                                aria-label="Play preview"
                                aria-pressed="false"
                              >
                                <svg
                                  className="sa-icon-play"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    d="M8.5 5.5v13l10-6.5z"
                                    fill="currentColor"
                                  />
                                </svg>
                                <svg
                                  className="sa-icon-pause"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    d="M7.5 5h3v14h-3zm6 0h3v14h-3z"
                                    fill="currentColor"
                                  />
                                </svg>
                              </button>
                              <span className="sa-timecode">
                                <b data-preview-time="">00:24</b> /{" "}
                                <span data-preview-total="">04:00</span>
                              </span>
                            </div>
                            <div
                              className="sa-transport-right"
                              aria-hidden="true"
                            >
                              <span className="sa-mini-pill" data-mode-pill="">
                                Marquee
                              </span>
                              <span className="sa-mini-pill">
                                Narrator · Warm
                              </span>
                              <span className="sa-mini-pill">+ Scene</span>
                            </div>
                          </div>

                          <div
                            className="sa-timeline"
                            aria-label="Studio timeline"
                          >
                            <div className="sa-ruler" aria-hidden="true">
                              <span>00:00</span>
                              <span>01:00</span>
                              <span>02:00</span>
                              <span>03:00</span>
                              <span>04:00</span>
                            </div>
                            <div className="sa-track-area">
                              <div className="sa-playhead" aria-hidden="true">
                                <span />
                              </div>
                              <div className="sa-shot-row">
                                <button
                                  type="button"
                                  className="sa-shot is-active"
                                  data-shot="0"
                                  aria-pressed="true"
                                >
                                  <span
                                    className="sa-shot-strips"
                                    aria-hidden="true"
                                  >
                                    <i
                                      style={
                                        {
                                          backgroundImage:
                                            "url('/assets/image-02.jpg')",
                                        } as CSSProperties
                                      }
                                    />
                                    <i
                                      style={
                                        {
                                          backgroundImage:
                                            "url('/assets/image-02.jpg')",
                                        } as CSSProperties
                                      }
                                    />
                                  </span>
                                  <span className="sa-shot-meta">
                                    <strong>The last light</strong>
                                    <small>1:20</small>
                                  </span>
                                </button>
                                <button
                                  type="button"
                                  className="sa-shot"
                                  data-shot="1"
                                  aria-pressed="false"
                                >
                                  <span
                                    className="sa-shot-strips"
                                    aria-hidden="true"
                                  >
                                    <i
                                      style={
                                        {
                                          backgroundImage:
                                            "url('/assets/image-10.jpg')",
                                        } as CSSProperties
                                      }
                                    />
                                    <i
                                      style={
                                        {
                                          backgroundImage:
                                            "url('/assets/image-10.jpg')",
                                        } as CSSProperties
                                      }
                                    />
                                  </span>
                                  <span className="sa-shot-meta">
                                    <strong>Night takes over</strong>
                                    <small>1:20</small>
                                  </span>
                                </button>
                                <button
                                  type="button"
                                  className="sa-shot"
                                  data-shot="2"
                                  aria-pressed="false"
                                >
                                  <span
                                    className="sa-shot-strips"
                                    aria-hidden="true"
                                  >
                                    <i
                                      style={
                                        {
                                          backgroundImage:
                                            "url('/assets/image-08.webp')",
                                        } as CSSProperties
                                      }
                                    />
                                    <i
                                      style={
                                        {
                                          backgroundImage:
                                            "url('/assets/image-08.webp')",
                                        } as CSSProperties
                                      }
                                    />
                                  </span>
                                  <span className="sa-shot-meta">
                                    <strong>Horizon glow</strong>
                                    <small>1:20</small>
                                  </span>
                                </button>
                              </div>
                              <div className="sa-audio-row" aria-hidden="true">
                                <span className="sa-audio-track">
                                  Voiceover · Warm documentary
                                </span>
                                <span className="sa-caption-track">
                                  Captions · Auto-synced
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <aside
                          className="sa-inspector"
                          aria-label="Scene inspector"
                        >
                          <div className="sa-insp-head">
                            <strong data-insp-title="">Scene 01</strong>
                            <small data-insp-sub="">
                              The last light · 3 scenes
                            </small>
                          </div>
                          <div className="sa-insp-group">
                            <span className="sa-insp-label">
                              LAYOUT &amp; FORMAT
                            </span>
                            <div className="sa-insp-row">
                              <span>Frame</span>
                              <span className="sa-insp-val" data-insp-aspect="">
                                16:9 · 1080p
                              </span>
                            </div>
                            <div className="sa-insp-row">
                              <span>Shot mode</span>
                              <span className="sa-insp-val" data-insp-mode="">
                                Marquee
                              </span>
                            </div>
                            <div className="sa-insp-row">
                              <span>Corner radius</span>
                              <span className="sa-insp-val">8 px</span>
                            </div>
                          </div>
                          <div className="sa-insp-group">
                            <span className="sa-insp-label">
                              MOTION &amp; TYPE
                            </span>
                            <div className="sa-insp-row">
                              <span>Transition</span>
                              <span className="sa-insp-val">Quintic</span>
                            </div>
                            <div className="sa-insp-row">
                              <span>Title</span>
                              <span
                                className="sa-insp-val"
                                data-insp-title-state=""
                              >
                                Ready
                              </span>
                            </div>
                            <div className="sa-insp-row">
                              <span>Captions</span>
                              <span className="sa-toggle" aria-hidden="true">
                                <i />
                              </span>
                            </div>
                          </div>
                          <div className="sa-insp-group">
                            <span className="sa-insp-label">BACKDROP</span>
                            <div
                              className="sa-insp-swatches"
                              aria-hidden="true"
                            >
                              <i data-insp-swatch="noir" />
                              <i data-insp-swatch="paper" />
                              <i data-insp-swatch="slate" />
                              <i data-insp-swatch="terracotta" />
                            </div>
                          </div>
                        </aside>
                      </div>
                    </div>
                  </div>

                  <canvas className="showcase-wake" aria-hidden="true" />
                </div>
              </div>

              <div className="showcase-rail">
                <div className="showcase-ruler" aria-hidden="true">
                  <canvas className="showcase-ruler-canvas" />
                </div>
                <div className="showcase-rail-window">
                  <ol
                    className="showcase-chapters"
                    aria-label="Studio workflow"
                  >
                    <li className="showcase-step" data-step-item="0">
                      <button
                        type="button"
                        className="chapter-btn"
                        data-chapter="0"
                        aria-pressed="true"
                      >
                        <span className="chapter-number">01</span>
                        <strong>Swap the footage</strong>
                        <span className="chapter-desc">
                          Drop in a brief, clips, or stills. The pacing and
                          structure lock into place.
                        </span>
                      </button>
                    </li>
                    <li className="showcase-step" data-step-item="1">
                      <button
                        type="button"
                        className="chapter-btn"
                        data-chapter="1"
                        aria-pressed="false"
                      >
                        <span className="chapter-number">02</span>
                        <strong>Add type &amp; voice</strong>
                        <span className="chapter-desc">
                          Titles, captions, and narration animated cleanly onto
                          every frame.
                        </span>
                      </button>
                    </li>
                    <li className="showcase-step" data-step-item="2">
                      <button
                        type="button"
                        className="chapter-btn"
                        data-chapter="2"
                        aria-pressed="false"
                      >
                        <span className="chapter-number">03</span>
                        <strong>Change the backdrop</strong>
                        <span className="chapter-desc">
                          Cinema black, warm paper, or a rich film grade behind
                          your shots.
                        </span>
                      </button>
                      <div
                        className="chapter-swatches"
                        role="group"
                        aria-label="Choose backdrop color"
                      >
                        <span className="swatch-ring" aria-hidden="true" />
                        <button
                          type="button"
                          className="swatch-btn"
                          data-backdrop-btn="noir"
                          aria-label="Cinema noir backdrop"
                          aria-pressed="true"
                          style={{ "--swatch": "#262422" } as CSSProperties}
                        />
                        <button
                          type="button"
                          className="swatch-btn"
                          data-backdrop-btn="paper"
                          aria-label="Warm paper backdrop"
                          aria-pressed="false"
                          style={{ "--swatch": "#ece6da" } as CSSProperties}
                        />
                        <button
                          type="button"
                          className="swatch-btn"
                          data-backdrop-btn="slate"
                          aria-label="Dusk slate backdrop"
                          aria-pressed="false"
                          style={{ "--swatch": "#485a77" } as CSSProperties}
                        />
                        <button
                          type="button"
                          className="swatch-btn"
                          data-backdrop-btn="terracotta"
                          aria-label="nullcuts terracotta backdrop"
                          aria-pressed="false"
                          style={{ "--swatch": "#c84b24" } as CSSProperties}
                        />
                      </div>
                    </li>
                    <li className="showcase-step" data-step-item="3">
                      <button
                        type="button"
                        className="chapter-btn"
                        data-chapter="3"
                        aria-pressed="false"
                      >
                        <span className="chapter-number">04</span>
                        <strong>Stack scenes</strong>
                        <span className="chapter-desc">
                          Chain shots into one cut, joined by smooth transitions
                          and timed audio.
                        </span>
                      </button>
                    </li>
                    <li className="showcase-finale" data-step-item="4">
                      <button
                        type="button"
                        className="finale-btn"
                        data-chapter="4"
                        aria-pressed="false"
                      >
                        <span className="finale-line">
                          <span className="finale-arrow" aria-hidden="true">
                            →
                          </span>
                          <span className="finale-text" data-finale-lead="">
                            Start from a story brief
                          </span>
                        </span>
                        <span className="finale-tail">
                          then make it
                          <br />
                          unmistakably <em>(yours)</em>
                        </span>
                      </button>
                    </li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
