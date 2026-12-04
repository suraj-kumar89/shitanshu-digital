export default function HowIThink() {
  return (
    <div className="think" id="sec-think" data-section="How I think">
      <section className="pov">
        <div className="inr">
          <div className="hd rv" id="think-h1">
            <p className="eyebrow">How I think</p>
            <h2>The real problem is usually not the obvious one.</h2>
            <p className="lede">
              Every one of these has been described to me on a first call, almost word for word. The symptom is common. The diagnosis usually is not, which is why so many of them end up being solved with more budget.
            </p>
          </div>
          <div className="split rv" id="think-h2x">
            <div className="list" role="tablist" aria-label="Scenarios">
              <div className="item on" data-i="0">
                <button className="it" type="button" aria-expanded="true" aria-controls="think-pane-01">
                  <span className="n">01</span>
                  {" "}
                  <span className="t">Google and Meta both claim the same sale.</span>
                  {" "}
                  <span className="tog" aria-hidden="true">
                    <i />
                    <i />
                  </span>
                </button>
                <div className="pane" id="think-pane-01" role="region">
                  <div className="pin">
                    <figure className="viz double">
                      <svg viewBox="0 0 360 200" aria-hidden="true">
                        <text className="lab" x="20" y="22">WHAT THE PLATFORMS CLAIM</text>
                        <text className="lab ln" x="20" y="62">CLAIMED</text>
                        <rect className="b g1" x="96" y="46" width="120" height="20" rx="4" />
                        <rect className="b g2" x="216" y="46" width="96" height="20" rx="4" />
                        <text className="val v1" x="108" y="60">GOOGLE</text>
                        <text className="val v2" x="228" y="60">META</text>
                        <text className="lab ln" x="20" y="116">ACTUAL</text>
                        <rect className="b real" x="96" y="100" width="160" height="20" rx="4" />
                        <path className="cut" d="M256 36v100" />
                        <rect className="over" x="256" y="46" width="56" height="20" rx="4" />
                        <path className="brk" d="M256 150h56" />
                        <path className="brk" d="M256 146v8M312 146v8" />
                        <text className="lab hot" x="256" y="172">COUNTED TWICE</text>
                      </svg>
                    </figure>
                    <p className="diag">Two last-click models is not attribution, it is double counting.</p>
                    <p className="why">
                      Each platform reports every conversion it touched. Add the two together and they describe more revenue than the business actually made. That overlap is not a rounding error. It is the share of your budget whose contribution nobody has ever tested.
                    </p>
                    <div className="act">
                      <span className="al">What I do</span>
                      <span className="av">Measure against total revenue, then hold a channel out and watch what really moves.</span>
                    </div>
                  </div>
                </div>
                <span className="prog" aria-hidden="true">
                  <i />
                </span>
              </div>
              <div className="item" data-i="1">
                <button className="it" type="button" aria-expanded="false" aria-controls="think-pane-02">
                  <span className="n">02</span>
                  {" "}
                  <span className="t">We doubled spend. Revenue went up a third.</span>
                  {" "}
                  <span className="tog" aria-hidden="true">
                    <i />
                    <i />
                  </span>
                </button>
                <div className="pane" id="think-pane-02" role="region">
                  <div className="pin">
                    <figure className="viz marginal">
                      <svg viewBox="0 0 360 200" aria-hidden="true">
                        <path className="ax" d="M44 160H340" />
                        <path className="ax" d="M44 24v136" />
                        <text className="lab" x="44" y="18">RETURN PER EXTRA RUPEE</text>
                        <path className="floor" d="M44 122H340" />
                        <text className="lab fl" x="286" y="116">MARGIN FLOOR</text>
                        <path className="blend" d="M56 70H336" />
                        <text className="lab bl" x="256" y="62">BLENDED ROAS</text>
                        <path className="marg" d="M56 44C112 48 152 86 186 118c30 28 86 34 150 36" />
                        <circle className="hit" cx="186" cy="118" r="5" />
                        <text className="lab hot" x="150" y="186">SCALE STOPS HERE</text>
                        <path className="drop" d="M186 122v52" />
                      </svg>
                    </figure>
                    <p className="diag">Average ROAS held. Marginal ROAS had already collapsed.</p>
                    <p className="why">
                      Your first lakh buys the cheapest impressions available. The fifth buys whatever is left. Blended ROAS keeps looking healthy because it averages the good spend with the bad, which is why the algorithm usually gets blamed instead.
                    </p>
                    <div className="act">
                      <span className="al">What I do</span>
                      <span className="av">Price the next rupee, not the whole account. Scale stops where marginal return meets your margin.</span>
                    </div>
                  </div>
                </div>
                <span className="prog" aria-hidden="true">
                  <i />
                </span>
              </div>
              <div className="item" data-i="2">
                <button className="it" type="button" aria-expanded="false" aria-controls="think-pane-03">
                  <span className="n">03</span>
                  {" "}
                  <span className="t">The best campaign by ROAS is the one losing money.</span>
                  {" "}
                  <span className="tog" aria-hidden="true">
                    <i />
                    <i />
                  </span>
                </button>
                <div className="pane" id="think-pane-03" role="region">
                  <div className="pin">
                    <figure className="viz margin">
                      <svg viewBox="0 0 360 200" aria-hidden="true">
                        <path className="ax" d="M30 124H340" />
                        <g className="ga">
                          <rect className="b roas" x="68" y="54" width="30" height="70" rx="4" />
                          <rect className="b neg" x="106" y="124" width="30" height="34" rx="4" />
                          <text className="val big" x="62" y="44">4.1x</text>
                          <text className="lab" x="62" y="180">CAMPAIGN A</text>
                        </g>
                        <g className="gb">
                          <rect className="b roas" x="220" y="84" width="30" height="40" rx="4" />
                          <rect className="b pos" x="258" y="70" width="30" height="54" rx="4" />
                          <text className="val big" x="214" y="44">2.2x</text>
                          <text className="lab hot" x="214" y="180">CAMPAIGN B</text>
                        </g>
                        <text className="lab key k1" x="30" y="18">ROAS</text>
                        <text className="lab key k2" x="86" y="18">CONTRIBUTION</text>
                        <rect className="sw s1" x="12" y="10" width="10" height="10" rx="2" />
                        <rect className="sw s2" x="68" y="10" width="10" height="10" rx="2" />
                      </svg>
                    </figure>
                    <p className="diag">{"ROAS is weighted by revenue. Your P&L is weighted by margin."}</p>
                    <p className="why">
                      Discount-led products convert easily and report beautifully. After cost of goods, shipping, payment fees and returns, the campaign with the strongest ROAS can be the one you are paying to keep running.
                    </p>
                    <div className="act">
                      <span className="al">What I do</span>
                      <span className="av">Send margin back into the account so the platform bids on contribution, not revenue.</span>
                    </div>
                  </div>
                </div>
                <span className="prog" aria-hidden="true">
                  <i />
                </span>
              </div>
              <div className="item" data-i="3">
                <button className="it" type="button" aria-expanded="false" aria-controls="think-pane-04">
                  <span className="n">04</span>
                  {" "}
                  <span className="t">Cost per lead fell and the sales team went quiet.</span>
                  {" "}
                  <span className="tog" aria-hidden="true">
                    <i />
                    <i />
                  </span>
                </button>
                <div className="pane" id="think-pane-04" role="region">
                  <div className="pin">
                    <figure className="viz proxy">
                      <svg viewBox="0 0 360 200" aria-hidden="true">
                        <path className="ax" d="M44 158H340" />
                        <path className="ax" d="M44 26v132" />
                        <path className="cpl" d="M58 60C104 72 152 92 200 108c44 14 92 20 128 22" />
                        <text className="lab dn" x="236" y="150">COST PER LEAD</text>
                        <path className="cps" d="M58 128C104 122 152 108 200 86c44 -20 92 -34 128 -40" />
                        <circle className="end" cx="328" cy="46" r="4.5" />
                        <text className="lab hot" x="214" y="38">COST PER SALE</text>
                        <text className="lab" x="44" y="18">SAME ACCOUNT, SAME MONTH</text>
                      </svg>
                    </figure>
                    <p className="diag">You optimised towards a form, so the platform went and found form fillers.</p>
                    <p className="why">
                      A platform will get very good at whatever you send back to it. If the only event it sees is a form submission, it will learn to find people who submit forms. Nobody in the account knows which of those a salesperson could ever close.
                    </p>
                    <div className="act">
                      <span className="al">What I do</span>
                      <span className="av">Feed qualified and closed-won back in, so bidding happens against outcomes sales would recognise.</span>
                    </div>
                  </div>
                </div>
                <span className="prog" aria-hidden="true">
                  <i />
                </span>
              </div>
              <div className="item" data-i="4">
                <button className="it" type="button" aria-expanded="false" aria-controls="think-pane-05">
                  <span className="n">05</span>
                  {" "}
                  <span className="t">CAC looks fine until you separate new from returning.</span>
                  {" "}
                  <span className="tog" aria-hidden="true">
                    <i />
                    <i />
                  </span>
                </button>
                <div className="pane" id="think-pane-05" role="region">
                  <div className="pin">
                    <figure className="viz cac">
                      <svg viewBox="0 0 360 200" aria-hidden="true">
                        <text className="lab" x="20" y="22">COST TO ACQUIRE</text>
                        <text className="lab ln" x="20" y="68">BLENDED</text>
                        <rect className="b mix" x="110" y="52" width="92" height="22" rx="4" />
                        <text className="val" x="210" y="68">LOOKS FINE</text>
                        <path className="split" d="M138 82v16h-16v16" />
                        <path className="split" d="M138 82v16h16v30" />
                        <text className="lab ln" x="20" y="130">NEW</text>
                        <rect className="b hotb" x="110" y="114" width="196" height="22" rx="4" />
                        <text className="lab ln" x="20" y="170">RETURNING</text>
                        <rect className="b low" x="110" y="154" width="26" height="22" rx="4" />
                        <text className="val dim2" x="146" y="170">ALREADY COMING BACK</text>
                      </svg>
                    </figure>
                    <p className="diag">Blended CAC is a mix, and the mix is flattering you.</p>
                    <p className="why">
                      Returning customers are cheap to reach and many were coming back anyway. Average them in and acquisition looks affordable. Separate them and you find what a genuinely new customer costs, which is the number that decides whether you can scale at all.
                    </p>
                    <div className="act">
                      <span className="al">What I do</span>
                      <span className="av">Report new-customer CAC against contribution, and keep retention spend on its own line.</span>
                    </div>
                  </div>
                </div>
                <span className="prog" aria-hidden="true">
                  <i />
                </span>
              </div>
            </div>
          </div>
          <aside className="band rv" id="think-h3">
            <div className="bl">
              <p className="bh">Want to know which of these is happening in your account?</p>
              <p className="bs">A performance marketing audit: what is working, what is not, and what I would change first.</p>
            </div>
            <a className="bbtn" href="#sec-start">
              {" Request an audit "}
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
              </svg>
            </a>
          </aside>
        </div>
      </section>
    </div>
  );
}
