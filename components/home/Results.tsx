export default function Results() {
  return (
    <div className="results" id="sec-results" data-section="Results">
      <section className="sec">
        <div className="wrap">
          <p className="eyebrow">Results</p>
          <h2>
            <span className="chrome">What changed in four real accounts.</span>
          </h2>
          <p className="lede">Different problems, different fixes, and the number each one moved.</p>
          <div className="stack">
            <article className="card" style={{"--field": "rgba(94,106,210,.2)", "--pill-bg": "rgba(94,106,210,.1)", "--pill-br": "rgba(94,106,210,.35)", "--pill-fg": "#AEB5F0"}}>
              <div className="copy">
                <span className="pill">Ecommerce · D2C</span>
                <p className="figure">
                  <span className="chrome">+38.89</span>
                  <span className="unit chrome">%</span>
                </p>
                <p className="kicker">More revenue, on the same ad spend.</p>
                <p className="detail">The budget did not move. What the budget was buying did.</p>
                <p className="biz">An established apparel brand with a mature catalogue, selling direct and through marketplaces.</p>
              </div>
              <div className="visual">
                <div className="slot" data-slot="revenue-vs-spend">
                  <div className="frame">
                    <div className="ft">
                      <span>Revenue vs spend</span>
                    </div>
                    <svg viewBox="0 0 360 170" preserveAspectRatio="none" aria-hidden="true">
                      <defs>
                        <linearGradient id="results-rev" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#8E96F2" stopOpacity=".34" />
                          <stop offset="100%" stopColor="#8E96F2" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <g stroke="rgba(245,245,247,.07)" strokeWidth="1">
                        <line x1="0" y1="42" x2="360" y2="42" />
                        <line x1="0" y1="86" x2="360" y2="86" />
                        <line x1="0" y1="130" x2="360" y2="130" />
                      </g>
                      <path d="M8,132 C70,126 130,104 200,72 C260,46 310,30 352,22 L352,160 L8,160 Z" fill="url(#results-rev)" />
                      <path d="M8,132 C70,126 130,104 200,72 C260,46 310,30 352,22" fill="none" stroke="#A9B0FF" strokeWidth="2.6" strokeLinecap="round" />
                      <path d="M8,138 C80,139 160,140 240,139 C300,138 330,138 352,137" fill="none" stroke="rgba(245,245,247,.34)" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="5 6" />
                      <circle cx="352" cy="22" r="4.5" fill="#A9B0FF" />
                    </svg>
                    <div className="legend">
                      <span>
                        <i style={{background: "#A9B0FF"}} />
                        Revenue
                      </span>
                      {" "}
                      <span>
                        <i style={{background: "rgba(245,245,247,.34)"}} />
                        Ad spend
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
            <article className="card" style={{"--field": "rgba(255,121,27,.17)", "--pill-bg": "rgba(255,121,27,.09)", "--pill-br": "rgba(255,121,27,.32)", "--pill-fg": "#FFC08A"}}>
              <div className="copy">
                <span className="pill">Audit</span>
                <p className="figure">
                  <span className="unit chrome">₹</span>
                  <span className="chrome">10</span>
                  <span className="unit chrome">L+</span>
                </p>
                <p className="kicker">In wasted ad spend, found in a single audit.</p>
                <p className="detail">The campaigns were running. The reports were arriving. The waste was still there.</p>
                <p className="biz">An account running Google and Meta side by side, managed but never independently reviewed.</p>
              </div>
              <div className="visual">
                <div className="slot" data-slot="where-the-waste-was">
                  <div className="frame">
                    <div className="ft">
                      <span>Where the waste sat</span>
                    </div>
                    <div className="bars">
                      <div className="brow hot">
                        <span className="bl">Search terms</span>
                        <span className="bt">
                          <i style={{width: "82%"}} />
                        </span>
                        <span className="bv">₹4.1L</span>
                      </div>
                      <div className="brow hot">
                        <span className="bl">Brand overlap</span>
                        <span className="bt">
                          <i style={{width: "58%"}} />
                        </span>
                        <span className="bv">₹2.9L</span>
                      </div>
                      <div className="brow">
                        <span className="bl">Placements</span>
                        <span className="bt">
                          <i style={{width: "34%"}} />
                        </span>
                        <span className="bv">₹1.7L</span>
                      </div>
                      <div className="brow">
                        <span className="bl">Audience overlap</span>
                        <span className="bt">
                          <i style={{width: "26%"}} />
                        </span>
                        <span className="bv">₹1.3L</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
            <article className="card" style={{"--field": "rgba(143,227,176,.14)", "--pill-bg": "rgba(143,227,176,.08)", "--pill-br": "rgba(143,227,176,.3)", "--pill-fg": "#9FE8BE"}}>
              <div className="copy">
                <span className="pill">Recurring</span>
                <p className="figure">
                  <span className="unit chrome">₹</span>
                  <span className="chrome">1.1</span>
                  <span className="unit chrome">L</span>
                </p>
                <p className="kicker">Taken out of the monthly run rate.</p>
                <p className="detail">Small inefficiencies get expensive when they repeat every month.</p>
                <p className="biz">A consumer brand where spend had quietly accumulated across campaigns over several years.</p>
              </div>
              <div className="visual">
                <div className="slot" data-slot="monthly-saving">
                  <div className="frame">
                    <div className="ft">
                      <span>Removed from the funnel</span>
                    </div>
                    <div className="ledger">
                      <div className="lrow">
                        <span>Duplicate retargeting</span>
                        <span className="amt">₹38,000</span>
                      </div>
                      <div className="lrow">
                        <span>Non-converting placements</span>
                        <span className="amt">₹31,500</span>
                      </div>
                      <div className="lrow">
                        <span>Branded term overlap</span>
                        <span className="amt">₹24,000</span>
                      </div>
                      <div className="lrow">
                        <span>Unused tooling</span>
                        <span className="amt">₹16,500</span>
                      </div>
                      <div className="lrow total">
                        <span>Every month</span>
                        <span className="amt">₹1,10,000</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
            <article className="card" style={{"--field": "rgba(94,106,210,.18)", "--pill-bg": "rgba(94,106,210,.1)", "--pill-br": "rgba(94,106,210,.35)", "--pill-fg": "#AEB5F0"}}>
              <div className="copy">
                <span className="pill">B2B SaaS</span>
                <p className="figure">
                  <span className="chrome">+380</span>
                  <span className="unit chrome">%</span>
                </p>
                <p className="kicker">More meetings booked.</p>
                <p className="detail">Not the cheapest leads. The ones the business could actually convert.</p>
                <p className="biz">A B2B software business selling to revenue teams, where a booked meeting is the real outcome.</p>
              </div>
              <div className="visual">
                <div className="slot" data-slot="funnel">
                  <div className="frame">
                    <div className="ft">
                      <span>Through the funnel</span>
                    </div>
                    <div className="funnel">
                      <div className="fstep w1">
                        <span className="fl">Leads</span>
                        <span>
                          <span className="fv">+302%</span>
                        </span>
                      </div>
                      <div className="fstep w2 lead">
                        <span className="fl">Meetings booked</span>
                        <span>
                          <span className="fv">+380%</span>
                        </span>
                      </div>
                      <div className="fstep w3">
                        <span className="fl">Sales</span>
                        <span>
                          <span className="fv">+188%</span>
                        </span>
                      </div>
                      <div className="fstep w3">
                        <span className="fl">Cost per lead</span>
                        <span>
                          <span className="fv">−75%</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
          <div className="after">
            <p>
              <span className="chrome">Every number here has a story behind it. Ask me for it.</span>
            </p>
            <a href="/work/">See the full work →</a>
          </div>
        </div>
      </section>
    </div>
  );
}
