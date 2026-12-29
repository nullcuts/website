import MarketingFooter from "./MarketingFooter";
import MarketingHeader from "./MarketingHeader";

export default function ResourceFrame({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <MarketingHeader resource />
      <div className="page-layout">{children}</div>
      <footer className="resource-footer"><MarketingFooter resource /></footer>
    </>
  );
}
