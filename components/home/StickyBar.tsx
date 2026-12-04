export default function StickyBar() {
  return (
    <div className="sbar" id="sbar" aria-hidden="true">
      <div className="sbar-in">
        <a className="sbar-wm" href="#sec-hero">Shitanshu Kumar</a>
        <nav className="sbar-nav" id="sbarNav" aria-label="Sections">
          <a href="#sec-results">Results</a>
          {" "}
          <a href="#sec-work">What I work on</a>
          {" "}
          <a href="#sec-why">Why work with me</a>
          {" "}
          <a href="#sec-words">Client reviews</a>
          {" "}
          <a href="#sec-fit">Who this is for</a>
        </nav>
        <a className="sbar-cta" href="https://calendly.com/shitanshu-digital/30min" target="_blank" rel="noopener">Book a strategy call</a>
      </div>
    </div>
  );
}
