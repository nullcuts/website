export const metadata = {
  title: "nullcuts \u2014 Faceless by design",
  description:
    "Make faceless films in nullcuts Studio. Start with an idea, script, or voiceover, edit in Cutroom, and export your finished film.",
  icons: { icon: "/assets/image-09.svg" },
};
import LandingMotion from "@/components/landing/LandingMotion";
import Hero from "@/components/landing/Hero";
import FilmBurn from "@/components/landing/FilmBurn";
import PosterFlight from "@/components/landing/PosterFlight";
import StudioShowcase from "@/components/landing/StudioShowcase";
import Cinema from "@/components/landing/Cinema";
import StudioFeatures from "@/components/landing/StudioFeatures";
import StoryBriefs from "@/components/landing/StoryBriefs";
import { StudioWorkflow, StudioFaq } from "@/components/landing/StudioGuide";
import MarketingHeader from "@/components/MarketingHeader";
import SiteFooter from "@/components/landing/SiteFooter";
export default function LandingPage() {
  return (
    <>
      <svg
        className="symbols"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <symbol id="i-play" viewBox="0 0 24 24">
          <path d="M9 5.5v13l10-6.5z" fill="currentColor" />
        </symbol>
        <symbol id="i-pause" viewBox="0 0 24 24">
          <path d="M8 5h3v14H8zm6 0h3v14h-3z" fill="currentColor" />
        </symbol>
        <symbol id="i-plus" viewBox="0 0 24 24">
          <path
            d="M12 5v14M5 12h14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </symbol>
        <symbol id="i-max" viewBox="0 0 24 24">
          <path
            d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </symbol>
        <symbol id="i-menu" viewBox="0 0 24 24">
          <path
            d="M4 8h16M4 16h16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </symbol>
        <symbol id="i-close" viewBox="0 0 24 24">
          <path
            d="m5 5 14 14M19 5 5 19"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </symbol>
        <symbol id="i-frame" viewBox="0 0 24 24">
          <path
            d="M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5m6-7h6v6H9z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.35"
          />
        </symbol>
        <symbol id="i-up" viewBox="0 0 24 24">
          <path
            d="M5 12l7-7 7 7m-7-7v15"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </symbol>
      </svg>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <MarketingHeader />
      <main id="main">
        <Hero />
        <FilmBurn />
        <PosterFlight />
        <StudioShowcase />
        <Cinema />
        <StudioFeatures />
        <StudioWorkflow />
        <StoryBriefs />
        <StudioFaq />
      </main>
      <SiteFooter />
      <LandingMotion />
    </>
  );
}
