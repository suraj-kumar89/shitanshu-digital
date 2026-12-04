export default function Person() {
  return (
    <div className="person" id="sec-person" data-section="Who you actually work with">
      <section className="person">
        <div className="wrap">
          <div className="copy" id="person-copy">
            <p className="eyebrow">Who you actually work with</p>
            <h2>
              <span className="chrome">The person you talk to is the person on your account.</span>
            </h2>
            <p className="lede">
              Paid acquisition goes wrong in the gap between the person who understood the business and the person running the account. Strategy drifts, nobody notices for a quarter, and the spend keeps going out.
            </p>
            <p className="lede">
              <b>I work on a small number of accounts at a time, and the thinking on them stays mine.</b>
              {" Execution runs through my team, to my direction. That is the whole model. It is also why I turn down more work than I take."}
            </p>
            <dl className="rail">
              <div className="row">
                <dt>What I do</dt>
                <dd>
                  {"Performance Marketing Consultant "}
                  <span>· strategy, media buying and measurement</span>
                </dd>
              </div>
              <div className="row">
                <dt>My agency</dt>
                <dd>
                  {"Bluvo Digital "}
                  <span>· founder</span>
                </dd>
              </div>
            </dl>
            <div className="acts">
              <a className="cta" href="https://calendly.com/shitanshu-digital/30min" target="_blank" rel="noopener">
                {" Schedule a call "}
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
                </svg>
              </a>
              {" "}
              <a className="li" href="https://www.linkedin.com/in/shitanshu-kumar1" target="_blank" rel="noopener">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                {" "}
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
          <figure className="card" id="person-card">
            <div className="shot">
              <img src="/images/shitanshu-kumar.jpg" alt="Shitanshu Kumar" width="1240" height="1722" />
              <figcaption className="pill">
                Shitanshu Kumar
                <em>Performance Marketing Consultant</em>
              </figcaption>
            </div>
          </figure>
        </div>
      </section>
    </div>
  );
}
