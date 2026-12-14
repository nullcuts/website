export default function StoryBriefs() {
  return (
    <>
      <section className="briefs" id="briefs" aria-labelledby="brief-title">
        <div className="wrap">
          <header className="brief-intro">
            <h2 id="brief-title">Pick a story to tell.</h2>
          </header>
          <div className="brief-grid">
            <article className="brief">
              <small>Nature documentary</small>
              <strong>Beneath the canopy</strong>
              <span className="brief-photo">
                <img
                  src="/assets/image-05.jpg"
                  loading="lazy"
                  alt="Sunlight breaking through a forest canopy"
                />
              </span>
              <span className="brief-description">
                Follow the light through the layers of a forest.
              </span>
              <b>
                Explore footage <i aria-hidden="true">→</i>
              </b>
            </article>
            <article className="brief">
              <small>Design explainer</small>
              <strong>The shape of a city</strong>
              <span className="brief-photo">
                <img
                  src="/assets/image-10.jpg"
                  loading="lazy"
                  alt="Sculptural architectural forms"
                />
              </span>
              <span className="brief-description">
                Explore how buildings shape the streets between them.
              </span>
              <b>
                Explore footage <i aria-hidden="true">→</i>
              </b>
            </article>
            <article className="brief">
              <small>Travel essay</small>
              <strong>A landscape in silence</strong>
              <span className="brief-photo">
                <img
                  src="/assets/image-11.jpg"
                  loading="lazy"
                  alt="Sandstone buttes rising from the desert floor"
                />
              </span>
              <span className="brief-description">
                Trace the passage of time across the desert.
              </span>
              <b>
                Explore footage <i aria-hidden="true">→</i>
              </b>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
