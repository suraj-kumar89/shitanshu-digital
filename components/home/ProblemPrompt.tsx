import { PROMPT_CONFIG, type PromptContext } from "@/lib/promptConfig";

export default function ProblemPrompt({ context = "performance-marketing" }: { context?: PromptContext }) {
  const cfg = PROMPT_CONFIG[context] ?? PROMPT_CONFIG.home;
  return (
    <div className="q" id="sec-q" data-section="What do you need help with">
      <section className="ask-sec" data-context={context}>
        <div className="ask-wrap">
          <h2>
            <span className="chrome" id="q-askTitle">{cfg.title}</span>
          </h2>
          <div className="shell">
            <div className="step" id="q-s1">
              <div className="box">
                <textarea id="q-problem" rows={4} aria-label="What do you need help with?" />
                <div className="boxfoot">
                  <button className="send" id="q-send" type="button" aria-label="Continue">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="chips" id="q-chips">
                {cfg.chips.map((t) => (
                  <button key={t} type="button" className="chip">{t}</button>
                ))}
              </div>
            </div>
            <div className="step hidden" id="q-s2">
              <div className="recap">
                <div className="rl">
                  <span className="tag">What you wrote</span>
                  {" "}
                  <button className="edit" id="q-edit" type="button">Edit</button>
                </div>
                <p id="q-recapText" />
              </div>
              <div className="fields">
                <div className="f">
                  <label htmlFor="q-name">Name</label>
                  {" "}
                  <input id="q-name" name="name" type="text" placeholder="Your name" autoComplete="name" />
                </div>
                <div className="f">
                  <label htmlFor="q-email">Work email</label>
                  {" "}
                  <input id="q-email" name="email" type="email" placeholder="name@company.com" autoComplete="email" />
                </div>
                <div className="f">
                  <label htmlFor="q-site">Website</label>
                  {" "}
                  <input id="q-site" name="website" type="text" placeholder="yourcompany.com" />
                </div>
                <div className="f">
                  <label htmlFor="q-phone">Phone</label>
                  {" "}
                  <input id="q-phone" name="phone" type="tel" placeholder="+91" autoComplete="tel" />
                </div>
                <div className="f">
                  <label htmlFor="q-spend">Monthly ad spend</label>
                  {" "}
                  <select id="q-spend" name="spend">
                    <option value="">Select a range</option>
                    <option>₹3L – ₹5L</option>
                    <option>₹5L – ₹15L</option>
                    <option>₹15L – ₹50L</option>
                    <option>Over ₹50L</option>
                    <option>Not running ads yet</option>
                  </select>
                </div>
                <div className="f">
                  <label htmlFor="q-svc">What you need help with</label>
                  {" "}
                  <select id="q-svc" name="service">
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
              <p className="aerr" id="q-aerr">Please fill in every field so I can give you a useful answer.</p>
              <button className="submit" id="q-submit" type="button">Send</button>
            </div>
            <div className="step hidden" id="q-s3">
              <div className="done">
                <div className="tick">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FF791B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </div>
                <h3>Got it.</h3>
                <p>I will read this properly and come back with what I would look at first.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
