import JsonLd from "@/components/shared/JsonLd";

export default function Faq() {
  return (
    <div className="ask" id="sec-ask" data-section="Questions">
      <section className="faq">
        <div className="inr">
          <div className="rv" id="ask-q1">
            <p className="eyebrow">FAQ</p>
            <h2>Questions I get asked.</h2>
          </div>
          <div className="split">
            <aside className="side rv" id="ask-q2">
              <p className="k">If yours is not here</p>
              <p className="sayit">Ask it on the call.</p>
              <p className="hint">Thirty minutes with me, not a sales team. No deck, and no proposal unless you ask for one.</p>
              <a className="ask" href="#sec-start">
                {" Book a strategy call "}
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </aside>
            <div className="qas rv" id="ask-q3">
              <div className="qa">
                <h3>
                  <button type="button" className="qt" aria-expanded="false">
                    <span className="qn">01</span>
                    {" "}
                    <span className="qx">Who is Shitanshu Kumar?</span>
                    {" "}
                    <span className="ico" aria-hidden="true" />
                  </button>
                </h3>
                <div className="ans">
                  <p>
                    Shitanshu Kumar is a performance marketing consultant based in Noida, India. He works with founders and growth teams on paid acquisition, measurement and spend decisions across Google Ads, Meta Ads and LinkedIn Ads. He is the founder of Bluvo Digital, and previously worked at Neil Patel Digital and led performance marketing at the B2B software company Outplay.
                  </p>
                </div>
              </div>
              <div className="qa">
                <h3>
                  <button type="button" className="qt" aria-expanded="false">
                    <span className="qn">02</span>
                    {" "}
                    <span className="qx">What does a performance marketing consultant actually do?</span>
                    {" "}
                    <span className="ico" aria-hidden="true" />
                  </button>
                </h3>
                <div className="ans">
                  <p>
                    A performance marketing consultant, sometimes advertised as a performance marketing expert, decides where paid budget goes and why, rather than only operating the platforms. In practice that means setting account structure, deciding which channels and campaigns get funded, making sure conversions are measured against outcomes the business cares about, and saying when spend should stop. Execution runs through a team; the strategy, structure and spend decisions stay with one accountable person.
                  </p>
                </div>
              </div>
              <div className="qa">
                <h3>
                  <button type="button" className="qt" aria-expanded="false">
                    <span className="qn">03</span>
                    {" "}
                    <span className="qx">What is a performance marketing audit?</span>
                    {" "}
                    <span className="ico" aria-hidden="true" />
                  </button>
                </h3>
                <div className="ans">
                  <p>
                    A performance marketing audit is a structured review of an existing ad account before any changes are made. It covers account structure, where budget is going, whether conversion tracking is measuring real outcomes, what the data can and cannot prove, and which changes would make the biggest difference first. The output is a view of what is working, what is not, and what to change in what order.
                  </p>
                </div>
              </div>
              <div className="qa">
                <h3>
                  <button type="button" className="qt" aria-expanded="false">
                    <span className="qn">04</span>
                    {" "}
                    <span className="qx">How do you know whether performance marketing is actually working?</span>
                    {" "}
                    <span className="ico" aria-hidden="true" />
                  </button>
                </h3>
                <div className="ans">
                  <p>
                    Platform-reported ROAS is not enough on its own, because each platform credits itself for conversions it touched and the totals can exceed the revenue the business actually made. A more reliable read combines total business revenue, contribution after cost of goods, shipping, payment fees and returns, and the cost of acquiring genuinely new customers as opposed to blended cost across new and returning buyers.
                  </p>
                </div>
              </div>
              <div className="qa">
                <h3>
                  <button type="button" className="qt" aria-expanded="false">
                    <span className="qn">05</span>
                    {" "}
                    <span className="qx">When should a business hire a performance marketing consultant?</span>
                    {" "}
                    <span className="ico" aria-hidden="true" />
                  </button>
                </h3>
                <div className="ans">
                  <p>
                    Usually when spend has grown faster than confidence in it. Common triggers are revenue no longer rising in line with budget, channels reporting numbers that do not reconcile with each other, lead volume holding while lead quality falls, or a team that cannot say what the next rupee of spend would be worth.
                  </p>
                </div>
              </div>
              <div className="qa">
                <h3>
                  <button type="button" className="qt" aria-expanded="false">
                    <span className="qn">06</span>
                    {" "}
                    <span className="qx">Which platforms and disciplines does Shitanshu Kumar work across?</span>
                    {" "}
                    <span className="ico" aria-hidden="true" />
                  </button>
                </h3>
                <div className="ans">
                  <p>
                    Google Ads, Meta Ads and LinkedIn Ads for paid acquisition; GA4, Google Tag Manager and Looker Studio for measurement and attribution; landing page and conversion rate work; and search and AI visibility, which covers being found in search results and cited in AI answers.
                  </p>
                </div>
              </div>
              <div className="qa">
                <h3>
                  <button type="button" className="qt" aria-expanded="false">
                    <span className="qn">07</span>
                    {" "}
                    <span className="qx">Does Shitanshu Kumar work with D2C, ecommerce or B2B?</span>
                    {" "}
                    <span className="ico" aria-hidden="true" />
                  </button>
                </h3>
                <div className="ans">
                  <p>
                    Both. The work spans D2C and ecommerce brands, where the economics turn on contribution margin, returns and new-customer acquisition cost, and B2B and SaaS businesses, where a booked meeting or a qualified pipeline opportunity is the outcome that matters rather than a form fill.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <JsonLd data={{"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Who is Shitanshu Kumar?", "acceptedAnswer": {"@type": "Answer", "text": "Shitanshu Kumar is a performance marketing consultant based in Noida, India. He works with founders and growth teams on paid acquisition, measurement and spend decisions across Google Ads, Meta Ads and LinkedIn Ads. He is the founder of Bluvo Digital, and previously worked at Neil Patel Digital and led performance marketing at the B2B software company Outplay."}}, {"@type": "Question", "name": "What does a performance marketing consultant actually do?", "acceptedAnswer": {"@type": "Answer", "text": "A performance marketing consultant, sometimes advertised as a performance marketing expert, decides where paid budget goes and why, rather than only operating the platforms. In practice that means setting account structure, deciding which channels and campaigns get funded, making sure conversions are measured against outcomes the business cares about, and saying when spend should stop. Execution runs through a team; the strategy, structure and spend decisions stay with one accountable person."}}, {"@type": "Question", "name": "What is a performance marketing audit?", "acceptedAnswer": {"@type": "Answer", "text": "A performance marketing audit is a structured review of an existing ad account before any changes are made. It covers account structure, where budget is going, whether conversion tracking is measuring real outcomes, what the data can and cannot prove, and which changes would make the biggest difference first. The output is a view of what is working, what is not, and what to change in what order."}}, {"@type": "Question", "name": "How do you know whether performance marketing is actually working?", "acceptedAnswer": {"@type": "Answer", "text": "Platform-reported ROAS is not enough on its own, because each platform credits itself for conversions it touched and the totals can exceed the revenue the business actually made. A more reliable read combines total business revenue, contribution after cost of goods, shipping, payment fees and returns, and the cost of acquiring genuinely new customers as opposed to blended cost across new and returning buyers."}}, {"@type": "Question", "name": "When should a business hire a performance marketing consultant?", "acceptedAnswer": {"@type": "Answer", "text": "Usually when spend has grown faster than confidence in it. Common triggers are revenue no longer rising in line with budget, channels reporting numbers that do not reconcile with each other, lead volume holding while lead quality falls, or a team that cannot say what the next rupee of spend would be worth."}}, {"@type": "Question", "name": "Which platforms and disciplines does Shitanshu Kumar work across?", "acceptedAnswer": {"@type": "Answer", "text": "Google Ads, Meta Ads and LinkedIn Ads for paid acquisition; GA4, Google Tag Manager and Looker Studio for measurement and attribution; landing page and conversion rate work; and search and AI visibility, which covers being found in search results and cited in AI answers."}}, {"@type": "Question", "name": "Does Shitanshu Kumar work with D2C, ecommerce or B2B?", "acceptedAnswer": {"@type": "Answer", "text": "Both. The work spans D2C and ecommerce brands, where the economics turn on contribution margin, returns and new-customer acquisition cost, and B2B and SaaS businesses, where a booked meeting or a qualified pipeline opportunity is the outcome that matters rather than a form fill."}}]}} />
    </div>
  );
}
