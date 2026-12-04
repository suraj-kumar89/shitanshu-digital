import Year from "@/components/shared/Year";

export default function Footer() {
  return (
    <div className="ft" id="sec-ft" data-section="Footer">
      <footer className="ft">
        <div className="inr">
          <div className="band" id="ft-band">
            <div className="gl" aria-hidden="true" />
            <p className="beyebrow">Last thing</p>
            <div className="btop">
              <div>
                <h2>
                  <span className="chrome">Book a strategy call.</span>
                </h2>
                <p className="lede">Thirty minutes with the person who would run the account. Bring it and I will tell you what I would look at first.</p>
              </div>
              <div className="acts">
                <a className="b b-1" href="https://calendly.com/shitanshu-digital/30min" data-cta="meeting" target="_blank" rel="noopener">Schedule a call</a>
              </div>
            </div>
          </div>
          <div className="top">
            <div className="brand">
              <p className="mark">Shitanshu Kumar</p>
              <p className="blurb">Performance marketing consultant. Paid acquisition, measurement and the spend decisions underneath them.</p>
              <p className="where">Noida · India</p>
              <div className="badge">
                <img src="/images/google-partner.svg" alt="Google Partner" width="80" height="77" loading="lazy" decoding="async" />
              </div>
            </div>
            <div className="col">
              <h4>Work</h4>
              <ul>
                <li>
                  <a href="/performance-marketing/">Performance marketing</a>
                </li>
                <li>
                  <a href="/google-ads/">Google Ads</a>
                </li>
                <li>
                  <a href="/meta-ads/">Meta Ads</a>
                </li>
                <li>
                  <a href="/linkedin-ads/">LinkedIn Ads</a>
                </li>
                <li>
                  <a href="/measurement/">{"Measurement & tracking"}</a>
                </li>
                <li>
                  <a href="/conversion/">{"Landing pages & conversion"}</a>
                </li>
                <li>
                  <a href="/search-ai-visibility/">{"Search & AI visibility"}</a>
                </li>
              </ul>
            </div>
            <div className="col">
              <h4>Before you decide</h4>
              <ul>
                <li>
                  <a href="/results/">Results</a>
                </li>
                <li>
                  <a href="/audit/">Performance marketing audit</a>
                </li>
                <li>
                  <a href="/faq/">Questions</a>
                </li>
              </ul>
            </div>
            <div className="col">
              <h4>Elsewhere</h4>
              <ul>
                <li>
                  <a className="soc" href="https://www.linkedin.com/in/shitanshu-kumar1" target="_blank" rel="noopener">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                    {" LinkedIn"}
                  </a>
                </li>
                <li>
                  <a href="#sec-start">Start a conversation</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="bar">
            <span>
              {"© "}
              <Year id="ft-yr" />
              {" Shitanshu Kumar. All rights reserved."}
            </span>
            {" "}
            <span>
              <a href="/privacy/">Privacy</a>
              {" · "}
              <a href="/terms/">Terms</a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
