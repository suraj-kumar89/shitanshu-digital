/**
 * Copy for the "What is your biggest ... problem?" prompt, per page.
 * The homepage uses "performance-marketing". Pass another key to
 * <ProblemPrompt context="google-ads" /> on a service page.
 */
export const PROMPT_CONFIG = {
  home: {
    title: "What is the biggest problem in your account?",
    chips: ["Spend is up, revenue is not", "CAC broke when we scaled", "Leads are cheap but unqualified", "Not sure where the waste is"],
    samples: [
      "We are spending 18 lakh a month and I cannot tell what is actually working…",
      "ROAS looks fine but new customer revenue has been flat for two quarters…",
      "Sales says the leads are junk, the dashboard says CPL improved…",
    ],
  },
  "performance-marketing": {
    title: "What is your biggest performance marketing problem?",
    chips: ["Spend is up, revenue is not", "CAC broke when we scaled", "Budget split across channels", "Every channel looks fine, blended CAC does not"],
    samples: [
      "We are spending 18 lakh a month and I cannot tell what is actually working…",
      "Google says it is working, Meta says it is working, blended CAC keeps rising…",
      "We want to double spend next quarter and I am not sure the economics hold…",
    ],
  },
  "google-ads": {
    title: "What is your biggest Google Ads problem?",
    chips: ["Performance Max is a black box", "Search terms look wasteful", "Too dependent on brand", "CPCs keep climbing"],
    samples: [
      "PMax is eating the budget and I cannot see what it is actually buying…",
      "Most of our conversions look like brand traffic we would have got anyway…",
      "Spend went up 40% this quarter, conversions did not move…",
    ],
  },
  "meta-ads": {
    title: "What is your biggest Meta Ads problem?",
    chips: ["Scaling broke performance", "Creative burns too fast", "CAC rising month on month", "Audiences feel exhausted"],
    samples: [
      "It worked at 4 lakh a month, at 12 the CAC nearly doubled…",
      "Every new creative works for four days and then dies…",
      "We keep finding new audiences and the numbers keep getting worse…",
    ],
  },
  "linkedin-ads": {
    title: "What is your biggest LinkedIn Ads problem?",
    chips: ["CPLs are very high", "Leads are not the right seniority", "Pipeline is not moving", "Not sure LinkedIn is right for us"],
    samples: [
      "Our CPL is 4,000 and sales says most of them are not decision makers…",
      "We get form fills but nothing reaches pipeline…",
      "We are spending on LinkedIn because B2B, not because we proved it works…",
    ],
  },
  measurement: {
    title: "What is your biggest measurement problem?",
    chips: ["Platforms disagree with each other", "Not sure what to optimise to", "Offline conversions are missing", "Reporting nobody trusts"],
    samples: [
      "Google, Meta and GA4 all report different numbers and nobody trusts any of them…",
      "We optimise to form fills but the business cares about qualified pipeline…",
      "Our CRM data never makes it back into the ad platforms…",
    ],
  },
  conversion: {
    title: "What is your biggest conversion problem?",
    chips: ["Traffic is fine, conversion is not", "Landing pages underperform", "Checkout drop-off", "Form quality is poor"],
    samples: [
      "We are paying for the traffic and losing it on the page…",
      "Conversion rate has not moved in a year despite more spend…",
      "People reach checkout and leave, and I do not know why…",
    ],
  },
  "search-ai": {
    title: "What is your biggest search and AI visibility problem?",
    chips: ["We do not show up in AI answers", "Rankings have dropped", "Competitors get cited, we do not", "Not sure where to start"],
    samples: [
      "When I ask ChatGPT about our category, our competitors come up and we do not…",
      "Organic traffic is falling and I think AI answers are part of it…",
      "We rank but nobody clicks any more…",
    ],
  },
  audit: {
    title: "What would you want the audit to answer?",
    chips: ["Where the waste is", "Whether to scale or fix", "If the agency is doing a good job", "Why performance stalled"],
    samples: [
      "I want an independent view before I renew with our current agency…",
      "We are about to double the budget and I want a second opinion first…",
      "Something is wrong and I cannot tell if it is the account, tracking or the offer…",
    ],
  },
  blog: {
    title: "What are you working through right now?",
    chips: ["A problem in my account", "A decision I am stuck on", "Something I read here", "Just exploring"],
    samples: [
      "I read this and I think we have the same problem, but bigger…",
      "I am trying to work out whether to scale or fix first…",
    ],
  },
} as const;

export type PromptContext = keyof typeof PROMPT_CONFIG;
