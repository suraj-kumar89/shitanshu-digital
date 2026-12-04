export default function Testimonials() {
  return (
    <div className="words" id="sec-words" data-section="In their words">
      <section className="tst">
        <div className="inner">
          <div className="hd">
            <div>
              <p className="eyebrow">In their words</p>
              <h2>What my clients say.</h2>
            </div>
            <div className="ctl">
              <span className="cnt">
                <b id="words-cur">01</b>
                {" / 07"}
              </span>
              {" "}
              <button className="nav" id="words-prev" disabled type="button" aria-label="Previous testimonial">
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M10 3.5 5.5 8 10 12.5" />
                </svg>
              </button>
              {" "}
              <button className="nav" id="words-next" type="button" aria-label="Next testimonial">
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M6 3.5 10.5 8 6 12.5" />
                </svg>
              </button>
            </div>
          </div>
          <div className="stage" id="words-stage" role="region" aria-roledescription="carousel" aria-label="Client testimonials" tabIndex={0}>
            <div className="track" id="words-track">
              <article className="slide on" data-i="0" aria-roledescription="slide" aria-label="1 of 7">
                <div className="fl">
                  <div className="mark" aria-hidden="true">“</div>
                  <blockquote className="fq">
                    Shitanshu is a highly skilled performance marketer. During our time together at Outplay he consistently delivered impressive results, thanks to his deep understanding of data analysis, ad creative and audience targeting. I was particularly impressed with his ability to deliver on lead requirements from paid campaigns while keeping costs low.
                  </blockquote>
                  <div className="stat">
                    <div className="sv" />
                    <div className="src">
                      <img className="clogo" style={{height: "22px"}} src="/images/outplay-logo-2.png" alt="Outplay" width="768" height="174" loading="lazy" decoding="async" />
                      {" "}
                      <span>B2B software · paid acquisition</span>
                    </div>
                  </div>
                </div>
                <figure className="fr">
                  <img src="/images/sandeep-john.jpg" alt="Sandeep John" width="1100" height="1100" loading="lazy" decoding="async" />
                  <figcaption className="fpill">
                    <span className="fpn">
                      <b>Sandeep John</b>
                      <span>Former colleague · Marketing Director, Outplay</span>
                    </span>
                    {" "}
                    <a className="lk" href="https://www.linkedin.com/in/sandeepjohn/" target="_blank" rel="noopener" aria-label="Sandeep John on LinkedIn">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </a>
                  </figcaption>
                </figure>
              </article>
              <article className="slide" data-i="1" aria-roledescription="slide" aria-label="2 of 7">
                <div className="fl">
                  <div className="mark" aria-hidden="true">“</div>
                  <blockquote className="fq">
                    We have been working with Shitanshu for over a year now, and we couldn’t be happier with the experience. He has played a significant role in helping us scale our sales and grow our business. He is extremely helpful, proactive and always available to answer our queries or guide us whenever needed. What we really appreciate is how invested he is in understanding our business and finding ways to improve our performance. It’s been a great experience working with him and his team, and we would highly recommend them!
                  </blockquote>
                  <div className="stat">
                    <div className="sv" />
                    <div className="src">
                      <img className="clogo" style={{height: "20px"}} src="/images/sana-gupta-logo.png" alt="Sana Gupta" width="342" height="64" loading="lazy" decoding="async" />
                      {" "}
                      <span>Womenswear D2C · sales growth</span>
                    </div>
                  </div>
                </div>
                <figure className="fr">
                  <img src="/images/sana-gupta.jpg" alt="Sana Gupta" width="1000" height="1000" loading="lazy" decoding="async" />
                  <figcaption className="fpill">
                    <span className="fpn">
                      <b>Sana Gupta</b>
                      <span>Client · Co-Founder and Creative Head</span>
                    </span>
                  </figcaption>
                </figure>
              </article>
              <article className="slide" data-i="2" aria-roledescription="slide" aria-label="3 of 7">
                <div className="fl">
                  <div className="mark" aria-hidden="true">“</div>
                  <blockquote className="fq">
                    Working with Shitanshu led to a clear increase in our website traffic and a noticeable drop in ad costs. His team was highly professional, met every deadline, and maintained excellent communication throughout. Their timely support and responsiveness truly stood out.
                  </blockquote>
                  <div className="stat">
                    <div className="sv" />
                    <div className="src">
                      <img className="clogo" style={{height: "25px"}} src="/images/alfa-pte-logo-2.png" alt="Alfa PTE" width="588" height="300" loading="lazy" decoding="async" />
                      {" "}
                      <span>Exam prep · paid media and SEO</span>
                    </div>
                  </div>
                </div>
                <figure className="fr">
                  <img src="/images/devang-savaliya.jpg" alt="Devang Savaliya" width="1000" height="1000" loading="lazy" decoding="async" />
                  <figcaption className="fpill">
                    <span className="fpn">
                      <b>Devang Savaliya</b>
                      <span>Client · CMO, Alfa PTE</span>
                    </span>
                    {" "}
                    <a className="lk" href="https://www.linkedin.com/in/devang-savaliya/" target="_blank" rel="noopener" aria-label="Devang Savaliya on LinkedIn">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    </a>
                  </figcaption>
                </figure>
              </article>
              <article className="slide" data-i="3" aria-roledescription="slide" aria-label="4 of 7">
                <div className="fl">
                  <div className="mark" aria-hidden="true">“</div>
                  <blockquote className="fq">
                    Shitanshu and his team has helped revive our yoga school, we went from zero visibility to getting student bookings within the first month. They transformed our website, ran effective ads, and got us ranking on Google for top keywords. Truly a game-changer for us.
                  </blockquote>
                  <div className="stat">
                    <div className="sv" />
                    <div className="src">
                      <img className="clogo" style={{height: "38px"}} src="/images/hariom-yoga-vidya-school-logo.png" alt="Hariom Yoga Vidya School" width="300" height="300" loading="lazy" decoding="async" />
                      {" "}
                      <span>Yoga school · website, ads and search</span>
                    </div>
                  </div>
                </div>
                <figure className="fr">
                  <img src="/images/pramod-sahoo.jpg" alt="Pramod Sahoo" width="1000" height="1000" loading="lazy" decoding="async" />
                  <figcaption className="fpill">
                    <span className="fpn">
                      <b>Pramod Sahoo</b>
                      <span>Client · Founder, Hariom Yoga Vidya School</span>
                    </span>
                  </figcaption>
                </figure>
              </article>
              <article className="slide" data-i="4" aria-roledescription="slide" aria-label="5 of 7">
                <div className="fl">
                  <div className="mark" aria-hidden="true">“</div>
                  <blockquote className="fq">
                    Working with Shitanshu and his team was a complete game-changer for our business. Before partnering with him, we were struggling to hit our targets despite investing in ads. But within just two months, not only did we surpass our lead generation goals, we also saw a significant jump in revenue. He doesn’t just run ads, he builds performance systems that actually move the needle.
                  </blockquote>
                  <div className="stat">
                    <div className="sv" />
                    <div className="src">
                      <img className="clogo" style={{height: "21px"}} src="/images/tasks-expert-logo.png" alt="Tasks Expert" width="738" height="182" loading="lazy" decoding="async" />
                      {" "}
                      <span>Services business · lead generation</span>
                    </div>
                  </div>
                </div>
                <figure className="fr">
                  <img src="/images/noaman-ansari.jpg" alt="Noaman Ansari" width="760" height="760" loading="lazy" decoding="async" />
                  <figcaption className="fpill">
                    <span className="fpn">
                      <b>Noaman Ansari</b>
                      <span>Client · CEO, Tasks Expert</span>
                    </span>
                  </figcaption>
                </figure>
              </article>
              <article className="slide" data-i="5" aria-roledescription="slide" aria-label="6 of 7">
                <div className="fl">
                  <div className="mark" aria-hidden="true">“</div>
                  <blockquote className="fq">
                    I have had the distinct pleasure of collaborating with Shitanshu on the digital marketing initiatives for Hangookd. His well-crafted campaigns and innovative approach have significantly boosted our sales and visibility online. His keen analytical skills and adaptability in strategy execution have profoundly impacted our business growth.
                  </blockquote>
                  <div className="stat">
                    <div className="sv" />
                    <div className="src">
                      <img className="clogo" style={{height: "34px"}} src="/images/hangookd-logo.png" alt="Hangookd" width="200" height="191" loading="lazy" decoding="async" />
                      {" "}
                      <span>Apparel brand · sales and visibility</span>
                    </div>
                  </div>
                </div>
                <figure className="fr">
                  <img src="/images/cheshta-mittal.jpg" alt="Cheshta Mittal" width="660" height="660" loading="lazy" decoding="async" />
                  <figcaption className="fpill">
                    <span className="fpn">
                      <b>Cheshta Mittal</b>
                      <span>Client · Founder, Hangookd</span>
                    </span>
                  </figcaption>
                </figure>
              </article>
              <article className="slide" data-i="6" aria-roledescription="slide" aria-label="7 of 7">
                <div className="fl">
                  <div className="mark" aria-hidden="true">“</div>
                  <blockquote className="fq">
                    Shitanshu’s team helped launch my fashion brand, Brazen Born, and we started getting orders much sooner than expected. Their strategy, audience targeting, and messaging were spot on. I’d recommend them to anyone starting a new brand.
                  </blockquote>
                  <div className="stat">
                    <div className="sv" />
                    <div className="src">
                      <img className="clogo" style={{height: "30px"}} src="/images/brazen-born-logo.png" alt="Brazen Born" width="160" height="70" loading="lazy" decoding="async" />
                      {" "}
                      <span>Fashion D2C · brand launch</span>
                    </div>
                  </div>
                </div>
                <figure className="fr">
                  <img src="/images/nisha-seth.jpg" alt="Nisha Seth" width="760" height="760" loading="lazy" decoding="async" />
                  <figcaption className="fpill">
                    <span className="fpn">
                      <b>Nisha Seth</b>
                      <span>Client · Co-Founder, Brazen Born</span>
                    </span>
                  </figcaption>
                </figure>
              </article>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
