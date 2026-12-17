export const metadata = {
  title: "Watch examples \u00b7 nullcuts",

  icons: { icon: "/assets/image-09.svg" },
};
import { studioUrl } from "@/lib/studio-url";
export default function Page() {
  return (
    <>
      <main id="main">
        <div className="page-content">
          <div className="page-title">
            <div>
              <h1>Watch examples</h1>
              <p>See a few directions you can take a faceless video.</p>
            </div>
            <a className="button" href={studioUrl("/auth/sign-up/")}>
              Start your own video
            </a>
          </div>
          <div className="gallery">
            <figure className="project-card example-video">
              <video
                controls
                playsInline
                preload="none"
                poster="/assets/image-01.jpg"
                src="/assets/video-01.mp4"
                aria-label="Above the blue"
              />
              <figcaption>Above the blue</figcaption>
            </figure>
            <figure className="project-card example-video">
              <video
                controls
                playsInline
                preload="none"
                poster="/assets/image-02.jpg"
                src="/assets/video-02.mp4"
                aria-label="City in motion"
              />
              <figcaption>City in motion</figcaption>
            </figure>
            <figure className="project-card example-video">
              <video
                controls
                playsInline
                preload="none"
                poster="/assets/image-03.jpg"
                src="/assets/video-03.mp4"
                aria-label="Into the alpine"
              />
              <figcaption>Into the alpine</figcaption>
            </figure>
          </div>
        </div>
      </main>
    </>
  );
}
