export default function StartForm() {
  return (
    <div className="start" id="sec-start" data-section="Start a conversation">
      <section className="form-sec">
        <div className="inr">
          <div className="grid">
            <div className="rv" id="start-f1">
              <p className="eyebrow">Start a conversation</p>
              <h2>Start with the problem, not a brief.</h2>
              <p className="lede">Describe what the account is doing in a few lines. I will tell you what I would look at first, whether or not we end up working together.</p>
              <p className="slab">On the call</p>
              <div className="steps">
                <div className="step">
                  <b>01</b>
                  <span>Thirty minutes, with me</span>
                </div>
                <div className="step">
                  <b>02</b>
                  <span>We open the account together</span>
                </div>
                <div className="step">
                  <b>03</b>
                  <span>Three things I would change</span>
                </div>
                <div className="step">
                  <b>04</b>
                  <span>No proposal unless you ask</span>
                </div>
              </div>
            </div>
            <div className="card rv" id="start-f2">
              <form className="form" id="start-form" noValidate>
                <div className="fld row2">
                  <div>
                    <label className="flab" htmlFor="start-nm">Name</label>
                    {" "}
                    <input id="start-nm" name="name" type="text" autoComplete="name" placeholder="Your name" required />
                  </div>
                  <div>
                    <label className="flab" htmlFor="start-em">Work email</label>
                    {" "}
                    <input id="start-em" name="email" type="email" autoComplete="email" placeholder="you@company.com" required />
                  </div>
                </div>
                <div className="fld row2">
                  <div>
                    <label className="flab" htmlFor="start-site">Website</label>
                    {" "}
                    <input id="start-site" name="website" type="text" placeholder="company.com" required />
                  </div>
                  <div>
                    <label className="flab" htmlFor="start-ph">Phone</label>
                    {" "}
                    <input id="start-ph" name="phone" type="tel" autoComplete="tel" placeholder="+91" required />
                  </div>
                </div>
                <div className="fld row2">
                  <div>
                    <label className="flab" htmlFor="start-spend">Monthly ad spend</label>
                    {" "}
                    <select id="start-spend" name="spend" required>
                      <option value="">Select a range</option>
                      <option>₹3L – ₹5L</option>
                      <option>₹5L – ₹15L</option>
                      <option>₹15L – ₹50L</option>
                      <option>Over ₹50L</option>
                      <option>Not running ads yet</option>
                    </select>
                  </div>
                  <div>
                    <label className="flab" htmlFor="start-svc">What you need help with</label>
                    {" "}
                    <select id="start-svc" name="service" required>
                      <option value="">Select one</option>
                      <option>Performance marketing</option>
                      <option>Google Ads</option>
                      <option>Meta Ads</option>
                      <option>LinkedIn Ads</option>
                      <option>Measurement</option>
                      <option>Landing pages</option>
                      <option>Not sure yet</option>
                    </select>
                  </div>
                </div>
                <div className="fld">
                  <label className="flab" htmlFor="start-msg">What is the account doing?</label>
                  {" "}
                  <textarea id="start-msg" name="message" required placeholder="Spend is up, revenue is flat." />
                </div>
                <p className="ferr" id="start-ferr">Please fill in every field so I can give you a useful answer.</p>
                <button className="btn" type="submit">Request an audit</button>
                <p className="note">Goes straight to me. No sequence, no sales team.</p>
              </form>
              <div className="done" id="start-done" role="status">
                <h3>Got it.</h3>
                <p>I read these myself and reply from my own address. If anything in what you sent needs a number from the account, I will ask for that first.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
