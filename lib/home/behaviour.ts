
/**
 * Homepage interactions, ported from the inline scripts of the original HTML.
 * Each function wires one section and registers its own clean-up on the Bag.
 */

import { Bag, mq, section } from "./scope";
import { PROMPT_CONFIG, type PromptContext } from "@/lib/promptConfig";

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

/* ---------------- shared enquiry submission ---------------- */


/* ---------------- shared enquiry submission ---------------- */



/* ---------------- shared enquiry submission ---------------- */

type EnquiryResponse = {
  saved: boolean;
  notificationSent: boolean;
};

export async function submitEnquiry(
  payload: Record<string, string>
): Promise<EnquiryResponse> {
  const response = await fetch("/api/enquiries", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...payload,
      landing_page: window.location.href,
      referrer: document.referrer || "",
    }),
  });

  let result: any;

  try {
    result = await response.json();
  } catch {
    throw new Error("Invalid response from the enquiry server.");
  }

  if (!response.ok || !result.success || !result.saved) {
    throw new Error(
      result.error ||
      "Unable to submit your enquiry. Please try again."
    );
  }

  console.log("[enquiry form] Lead saved:", {
    saved: result.saved,
    notificationSent: result.notificationSent,
  });

  return {
    saved: true,
    notificationSent: result.notificationSent === true,
  };
}

/**
 * Collect UTM and page tracking information.
 */
function getTrackingData(): Record<string, string> {
  const params = new URLSearchParams(window.location.search);

  return {
    landing_page: window.location.href,
    referrer: document.referrer || "",
    utm_source: params.get("utm_source") || "",
    utm_medium: params.get("utm_medium") || "",
    utm_campaign: params.get("utm_campaign") || "",
    utm_term: params.get("utm_term") || "",
    utm_id: params.get("utm_id") || "",
  };
}


/** Adds .in to each element once it scrolls into view. */
function reveal(
  bag: Bag,
  els: Array<Element | null>,
  threshold: number,
  stagger?: number
) {
  const io = bag.observe(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }),
    { threshold }
  );

  els.forEach((el, k) => {
    if (!el) return;

    if (stagger !== undefined) {
      (el as HTMLElement).style.animationDelay = k * stagger + "s";
    }

    io.observe(el);
  });
}

function tween(
  bag: Bag,
  from: number,
  to: number,
  dur: number,
  cb: (v: number) => void
) {
  let t0: number | null = null;

  const step = (t: number) => {
    if (t0 === null) t0 = t;

    const p = Math.min((t - t0) / dur, 1);
    const e = 1 - Math.pow(1 - p, 3);

    cb(from + (to - from) * e);

    if (p < 1) bag.raf(step);
  };

  bag.raf(step);
}

/* ---------------- hero: stats fade in, numbers count up ---------------- */

export function hero(bag: Bag) {
  const s = section("sec-hero", "hero-");

  if (!s.root) return;

  const reduced = mq("(prefers-reduced-motion: reduce)");

  reveal(bag, s.qa(".stat"), 0.3);

  const countUp = (el: HTMLElement) => {
    const target = parseInt(el.dataset.count || "0", 10);
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";

    if (reduced || !target) {
      el.textContent = prefix + target + suffix;
      return;
    }

    tween(bag, 0, target, 1400, (v) => {
      el.textContent = prefix + Math.round(v) + suffix;
    });
  };

  const seen = new WeakSet<Element>();

  const io = bag.observe(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting && !seen.has(e.target)) {
          seen.add(e.target);
          countUp(e.target as HTMLElement);
        }
      }),
    { threshold: 0.4 }
  );

  s.qa(".value").forEach((v) => io.observe(v));
}

/* ---------------- who you work with ---------------- */

export function person(bag: Bag) {
  const s = section("sec-person", "person-");

  if (!s.root) return;

  reveal(bag, [s.byId("card"), s.byId("copy")], 0.18);
}

/* ---------------- what I work on: the four looping diagrams ---------------- */

export function work(bag: Bag) {
  const s = section("sec-work", "work-");

  if (!s.root) return;

  const runAlloc = (v: HTMLElement) => {
    const rows = Array.from(v.querySelectorAll<HTMLElement>(".arow"));

    let flipped = false;

    const go = () => {
      flipped = !flipped;

      rows.forEach((r, idx) => {
        const a = +(r.dataset.from || 0);
        const b = +(r.dataset.to || 0);

        const from = flipped ? a : b;
        const to = flipped ? b : a;

        (r.querySelector("i") as HTMLElement).style.width = to + "%";

        const pc = r.querySelector(".pc") as HTMLElement;

        tween(bag, from, to, 2200, (val) => {
          pc.textContent = Math.round(val) + "%";
        });

        r.classList.toggle("up", flipped && idx === 0);
      });
    };

    bag.timeout(go, 500);
    bag.interval(go, 5400);
  };

  const io = bag.observe(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;

        io.unobserve(e.target);

        const v = e.target.querySelector<HTMLElement>(".viz");

        if (!v) return;

        if (v.classList.contains("alloc")) {
          return runAlloc(v);
        }

        if (v.classList.contains("graph")) {
          bag.timeout(() => v.classList.add("on"), 700);
          bag.interval(() => v.classList.toggle("on"), 5200);
          return;
        }

        if (v.classList.contains("conv")) {
          const n = v.querySelector<HTMLElement>("[data-count]")!;
          const hi = +(n.dataset.count || 0);
          const lo = 1.8;

          let up = false;

          const go = () => {
            up = !up;

            v.classList.toggle("on", up);

            tween(
              bag,
              up ? lo : hi,
              up ? hi : lo,
              1800,
              (val) => {
                n.textContent = val.toFixed(1) + "%";
              }
            );
          };

          bag.timeout(go, 600);
          bag.interval(go, 4800);
          return;
        }

        if (v.classList.contains("ask")) {
          const srcs = Array.from(
            v.querySelectorAll<HTMLElement>(".src")
          );

          const go = () => {
            v.classList.remove("on");

            srcs.forEach((x, i) => {
              x.style.transitionDelay = i * 0.22 + "s";
            });

            bag.timeout(() => v.classList.add("on"), 260);
          };

          bag.timeout(go, 600);
          bag.interval(go, 5600);
        }
      }),
    { threshold: 0.25 }
  );

  s.qa(".cell").forEach((c) => io.observe(c));
}

/* ---------------- why work with me: icons animate in ---------------- */

export function why(bag: Bag) {
  const s = section("sec-why", "why-");

  if (!s.root) return;

  const cs = s.qa<HTMLElement>(".cell");

  const io = bag.observe(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;

        const el = e.target as HTMLElement;
        const i = cs.indexOf(el);

        el.style.animationDelay = (i % 3) * 0.09 + "s";
        el.classList.add("in");

        bag.timeout(() => el.classList.add("go"), 180 + (i % 3) * 90);

        io.unobserve(el);
      }),
    { threshold: 0.3 }
  );

  cs.forEach((c) => io.observe(c));
}

/* ---------------- how I think: rotating scenarios ---------------- */

export function think(bag: Bag) {
  const s = section("sec-think", "think-");

  if (!s.root) return;

  const split = s.byId("h2x")!;
  const list = s.q<HTMLElement>(".list")!;
  const items = s.qa<HTMLElement>(".item");

  if (!split || !list || !items.length) return;

  // Both columns finish on the same line: size them to the tallest panel.
  const sizeSplit = () => {
    if (mq("(max-width:900px)")) {
      split.style.minHeight = "";
      list.style.minHeight = "";
      return;
    }

    let max = 0;

    items.forEach((o) => {
      max = Math.max(
        max,
        (o.querySelector(".pane") as HTMLElement).offsetHeight
      );
    });

    if (max) {
      split.style.minHeight = max + "px";
      list.style.minHeight = max + "px";
    }
  };

  let rt: number | undefined;

  bag.on(window, "resize", () => {
    clearTimeout(rt);
    rt = bag.timeout(sizeSplit, 150);
  });

  document.fonts?.ready.then(() => bag.alive && sizeSplit());

  bag.timeout(sizeSplit, 350);

  const DUR = 9000;

  let timer: number | undefined;
  let stopped = false;
  let cur = 0;

  const play = (it: HTMLElement) => {
    const pin = it.querySelector(".pin") as HTMLElement;

    pin.classList.remove("go");
    void pin.offsetWidth;
    pin.classList.add("go");
  };

  const sel = (i: number, manual = false) => {
    cur = i;

    items.forEach((o, k) => {
      const on = k === i;

      o.classList.toggle("on", on);
      o.classList.toggle("timed", on && !stopped);

      o.querySelector(".it")!.setAttribute(
        "aria-expanded",
        on ? "true" : "false"
      );

      if (!on) {
        o.querySelector(".pin")!.classList.remove("go");
      }
    });

    play(items[i]);

    if (manual) {
      stopped = true;
      clearTimeout(timer);

      items.forEach((o) => o.classList.remove("timed"));
    } else {
      clearTimeout(timer);

      if (!stopped) {
        timer = bag.timeout(
          () => sel((i + 1) % items.length),
          DUR
        );
      }
    }

    if (manual && mq("(max-width:900px)")) {
      const r = items[i].getBoundingClientRect();

      if (r.top < 64) {
        items[i].scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }
  };

  items.forEach((it, i) => {
    const btn = it.querySelector<HTMLElement>(".it");

    bag.on(btn, "click", () => sel(i, true));

    bag.on(btn, "keydown", (e: KeyboardEvent) => {
      let n: number | null = null;

      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        n = (i + 1) % items.length;
      }

      if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        n = (i - 1 + items.length) % items.length;
      }

      if (n !== null) {
        e.preventDefault();

        sel(n, true);

        items[n].querySelector<HTMLElement>(".it")!.focus();
      }
    });
  });

  // Pause the rotation while someone is reading.
  bag.on(split, "mouseenter", () => {
    if (stopped) return;

    split.classList.add("paused");
    clearTimeout(timer);
  });

  bag.on(split, "mouseleave", () => {
    if (stopped) return;

    split.classList.remove("paused");

    timer = bag.timeout(
      () => sel((cur + 1) % items.length),
      2600
    );
  });

  const io = bag.observe(
    (es) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;

        e.target.classList.add("in");

        if (e.target === split) {
          const auto =
            !mq("(prefers-reduced-motion: reduce)") &&
            !mq("(max-width:900px)");

          if (!auto) stopped = true;

          sel(0);
        }

        io.unobserve(e.target);
      }),
    { threshold: 0.12 }
  );

  ["h1", "h2x", "h3"].forEach((id, k) => {
    const el = s.byId(id);

    if (!el) return;

    el.style.animationDelay = k * 0.08 + "s";

    io.observe(el);
  });
}

/* ---------------- "what is your biggest problem" prompt ---------------- */

export function prompt(bag: Bag) {
  const s = section("sec-q", "q-");

  if (!s.root) return;

  const sec = s.q(".ask-sec")!;

  const ctx = (
    sec.getAttribute("data-context") || "home"
  ) as PromptContext;

  const cfg = PROMPT_CONFIG[ctx] || PROMPT_CONFIG.home;

  const chipsEl = s.byId("chips")!;
  const ta = s.byId<HTMLTextAreaElement>("problem")!;
  const send = s.byId("send")!;
  const s1 = s.byId("s1")!;
  const s2 = s.byId("s2")!;
  const s3 = s.byId("s3")!;
  const recapText = s.byId("recapText")!;
  const edit = s.byId("edit")!;
  const submit = s.byId<HTMLButtonElement>("submit")!;

  /* typed placeholder */

  let si = 0;
  let ci = 0;
  let typing = true;
  let paused = 0;
  let stopped = false;

  const tick = () => {
    if (stopped) return;

    const str = cfg.samples[si];

    if (paused > 0) {
      paused--;
    } else if (typing) {
      ci++;

      if (ci >= str.length) {
        typing = false;
        paused = 34;
      }
    } else {
      ci -= 2;

      if (ci <= 0) {
        ci = 0;
        typing = true;
        si = (si + 1) % cfg.samples.length;
        paused = 4;
      }
    }

    ta.setAttribute(
      "placeholder",
      str.slice(0, ci) + (typing ? "|" : "")
    );

    bag.timeout(tick, typing ? 42 : 18);
  };

  tick();

  const stopPlaceholder = () => {
    stopped = true;
    ta.setAttribute(
      "placeholder",
      "Describe it in a line or two…"
    );
  };

  const sync = () => {
    ta.style.height = "auto";
    ta.style.height = Math.max(128, ta.scrollHeight) + "px";

    send.classList.toggle(
      "ready",
      ta.value.trim().length >= 12
    );
  };

  bag.on(ta, "input", sync);
  bag.on(ta, "focus", stopPlaceholder);

  bag.on(chipsEl, "click", (e: MouseEvent) => {
    const c = (e.target as HTMLElement).closest(".chip");

    if (!c) return;

    stopPlaceholder();

    ta.value = (c.textContent || "").trim() + " — ";

    ta.focus();
    sync();
  });

  const show = (from: HTMLElement, to: HTMLElement) => {
    from.classList.add("gone");

    bag.timeout(() => {
      from.classList.add("hidden");
      from.classList.remove("gone");

      to.classList.remove("hidden");
      to.classList.add("enter");

      bag.raf(() => {
        bag.raf(() => to.classList.remove("enter"));
      });
    }, 300);
  };

  const next = () => {
    if (ta.value.trim().length < 12) {
      ta.focus();
      return;
    }

    recapText.textContent = ta.value.trim();

    show(s1, s2);

    bag.timeout(() => s.byId("name")?.focus(), 400);
  };

  bag.on(send, "click", next);

  bag.on(ta, "keydown", (e: KeyboardEvent) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      next();
    }
  });

  bag.on(edit, "click", () => {
    show(s2, s1);
    bag.timeout(() => ta.focus(), 400);
  });

  const AREQ = [
    "name",
    "email",
    "site",
    "phone",
    "spend",
    "svc",
  ];

  const aerr = s.byId("aerr")!;

  AREQ.forEach((id) => {
    const el = s.byId(id);

    if (!el) return;

    const clear = () => {
      el.classList.remove("bad");
      aerr.classList.remove("on");
    };

    bag.on(el, "input", clear);
    bag.on(el, "change", clear);
  });

  /* Submit Problem Prompt enquiry */

  bag.on(submit, "click", async () => {
    if (submit.disabled) return;

    let ok = true;

    AREQ.forEach((id) => {
      const el = s.byId<HTMLInputElement>(id);

      if (!el) return;

      const value = (el.value || "").trim();

      const bad =
        !value ||
        (id === "email" && !EMAIL_RE.test(value));

      el.classList.toggle("bad", bad);

      if (bad) ok = false;
    });

    if (!ok) {
      aerr.classList.add("on");
      return;
    }

    const payload: Record<string, string> = {
      context: ctx,
      problem: ta.value.trim(),
      message: ta.value.trim(),
      source_form: "nextjs_problem_prompt",
      ...getTrackingData(),
    };

    // Explicit mapping ensures correct database column names.
    const fieldMap: Record<string, string> = {
      name: "name",
      email: "email",
      site: "website",
      phone: "phone",
      spend: "spend",
      svc: "service",
    };

    AREQ.forEach((id) => {
      const el = s.byId<HTMLInputElement>(id);

      if (el) {
        payload[fieldMap[id]] = el.value.trim();
      }
    });

    aerr.classList.remove("on");

    submit.disabled = true;

    try {
      const result = await submitEnquiry(payload);

      if (!result.saved) {
        throw new Error("Your enquiry could not be saved.");
      }

      show(s2, s3);

    } catch (error) {
      console.error(
        "[problem prompt] submission failed:",
        error
      );

      aerr.textContent =
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.";

      aerr.classList.add("on");

    } finally {
      submit.disabled = false;
    }
  });

  sync();
}

/* ---------------- testimonials carousel ---------------- */

export function testimonials(bag: Bag) {
  const s = section("sec-words", "words-");

  if (!s.root) return;

  const stage = s.byId("stage")!;
  const track = s.byId("track")!;

  const slides = Array.from(
    track.querySelectorAll<HTMLElement>(".slide")
  );

  const cur = s.byId("cur")!;
  const prev = s.byId<HTMLButtonElement>("prev")!;
  const nextBtn = s.byId<HTMLButtonElement>("next")!;

  let i = 0;
  let drag = false;
  let x0 = 0;
  let dx = 0;
  let base = 0;

  const step = () => {
    const r = slides[0].getBoundingClientRect();
    const gap = parseFloat(getComputedStyle(track).gap) || 0;

    return r.width + gap;
  };

  const place = (px: number) => {
    track.style.transform = "translate3d(" + px + "px,0,0)";
  };

  const go = (n: number) => {
    i = Math.max(0, Math.min(n, slides.length - 1));

    base = -i * step();

    place(base);

    slides.forEach((sl, k) => {
      sl.classList.toggle("on", k === i);
    });

    cur.textContent = ("0" + (i + 1)).slice(-2);

    prev.disabled = i === 0;
    nextBtn.disabled = i === slides.length - 1;
  };

  bag.on(prev, "click", () => go(i - 1));
  bag.on(nextBtn, "click", () => go(i + 1));

  bag.on(stage, "keydown", (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(i - 1);
    }

    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(i + 1);
    }
  });

  const up = () => {
    if (!drag) return;

    drag = false;

    stage.classList.remove("drag");

    const t = step() * 0.18;

    if (dx < -t) go(i + 1);
    else if (dx > t) go(i - 1);
    else go(i);
  };

  bag.on(stage, "pointerdown", (e: PointerEvent) => {
    if ((e.target as HTMLElement).closest("a,button")) return;

    drag = true;
    x0 = e.clientX;
    dx = 0;

    stage.classList.add("drag");

    stage.setPointerCapture(e.pointerId);
  });

  bag.on(stage, "pointermove", (e: PointerEvent) => {
    if (!drag) return;

    e.preventDefault();

    dx = e.clientX - x0;

    place(base + dx);
  });

  bag.on(stage, "pointerup", up);
  bag.on(stage, "pointercancel", up);

  bag.on(stage, "dragstart", (e: Event) => {
    e.preventDefault();
  });

  bag.on(window, "resize", () => go(i));

  go(0);

  reveal(bag, [stage], 0.15);

  document.fonts?.ready.then(() => {
    if (bag.alive) go(i);
  });
}

/* ---------------- who this is for ---------------- */

export function fit(bag: Bag) {
  const s = section("sec-fit", "fit-");

  if (!s.root) return;

  reveal(bag, s.qa(".rv"), 0.12);
}

/* ---------------- start a conversation form ---------------- */

export function startForm(bag: Bag) {
  const s = section("sec-start", "start-");

  if (!s.root) return;

  const form = s.byId<HTMLFormElement>("form");
  const done = s.byId("done");
  const err = s.byId("ferr");

  if (!form || !done || !err) return;

  const req = [
    "nm",
    "em",
    "site",
    "ph",
    "spend",
    "svc",
    "msg",
  ];

  const check = () => {
    let ok = true;

    req.forEach((id) => {
      const el = s.byId<HTMLInputElement>(id);

      if (!el) return;

      const value = (el.value || "").trim();

      const bad =
        !value ||
        (id === "em" && !EMAIL_RE.test(value));

      el.classList.toggle("bad", bad);

      if (bad) ok = false;
    });

    return ok;
  };

  // Clear validation errors when user edits fields.
  req.forEach((id) => {
    const el = s.byId(id);

    if (!el) return;

    const clear = () => {
      el.classList.remove("bad");
      err.classList.remove("on");
    };

    bag.on(el, "input", clear);
    bag.on(el, "change", clear);
  });

  bag.on(form, "submit", async (e: Event) => {
    e.preventDefault();

    const button = form.querySelector<HTMLButtonElement>(
      'button[type="submit"]'
    );

    if (button?.disabled) return;

    if (!check()) {
      err.classList.add("on");
      return;
    }

    const payload: Record<string, string> = {
      ...getTrackingData(),
      source_form: "nextjs_start_form",
    };

    // Explicit mapping to match database column names.
    const fieldMap: Record<string, string> = {
      nm: "name",
      em: "email",
      site: "website",
      ph: "phone",
      spend: "spend",
      svc: "service",
      msg: "message",
    };

    req.forEach((id) => {
      const el = s.byId<HTMLInputElement>(id);

      if (el) {
        payload[fieldMap[id]] = el.value.trim();
      }
    });

    err.classList.remove("on");

    if (button) {
      button.disabled = true;
      button.textContent = "Submitting...";
    }

    try {
      const result = await submitEnquiry(payload);

      if (!result.saved) {
        throw new Error("Your enquiry could not be saved.");
      }

      console.log("[start form] Submission completed:", {
        saved: result.saved,
        notificationSent: result.notificationSent,
      });

      // Redirect after successful database submission.
      window.location.assign("/thank-you");

    } catch (error) {
      console.error(
        "[start form] submission failed:",
        error
      );

      err.textContent =
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.";

      err.classList.add("on");

    } finally {
      if (button) {
        button.disabled = false;
        button.textContent = "Request an audit";
      }
    }
  });

  reveal(
    bag,
    [s.byId("f1"), s.byId("f2")],
    0.12,
    0.08
  );
}

/* ---------------- FAQ ---------------- */

export function faq(bag: Bag) {
  const s = section("sec-ask", "ask-");

  if (!s.root) return;

  reveal(
    bag,
    [
      s.byId("q1"),
      s.byId("q2"),
      s.byId("q3"),
    ],
    0.1,
    0.08
  );

  s.qa(".qa").forEach((q) => {
    const btn = q.querySelector(".qt");

    bag.on(btn, "click", () => {
      const open = q.classList.toggle("open");

      btn!.setAttribute(
        "aria-expanded",
        open ? "true" : "false"
      );
    });
  });
}

/* ---------------- sticky bar: shows after the hero, tracks the section ---------------- */

export function stickyBar(bag: Bag) {
  const bar = document.getElementById("sbar");
  const nav = document.getElementById("sbarNav");

  if (!bar || !nav) return;

  const links = Array.from(nav.querySelectorAll("a"));

  const secs = links.map((a) =>
    document.querySelector(a.getAttribute("href") || "")
  );

  const hero = document.getElementById("sec-hero");

  let queued = false;
  let cur = -1;

  const tick = () => {
    queued = false;

    const y = window.scrollY;

    const past = hero
      ? y > hero.getBoundingClientRect().height * 0.75
      : y > 700;

    bar.classList.toggle("on", past);

    bar.setAttribute(
      "aria-hidden",
      past ? "false" : "true"
    );

    /* Whichever section owns the point a third of the way down the viewport. */

    const probe = window.innerHeight * 0.33;

    let idx = -1;

    secs.forEach((sec, i) => {
      if (sec && sec.getBoundingClientRect().top <= probe) {
        idx = i;
      }
    });

    if (idx !== cur) {
      if (cur > -1) links[cur].classList.remove("act");

      if (idx > -1) links[idx].classList.add("act");

      cur = idx;
    }
  };

  bag.on(
    window,
    "scroll",
    () => {
      if (!queued) {
        queued = true;
        bag.raf(tick);
      }
    },
    { passive: true }
  );

  bag.on(window, "resize", tick);

  tick();
}

/* ---------------- mobile CTA dock ---------------- */

export function ctaDock(bag: Bag) {
  const dock = document.getElementById("ctaDock");
  const hero = document.getElementById("sec-hero");

  if (!dock) return;

  const at = () => {
    const past = hero
      ? window.scrollY > hero.offsetHeight * 0.75
      : window.scrollY > 600;

    // Hide it over the form, where the real fields already are.
    const form = document.getElementById("sec-start");

    let over = false;

    if (form) {
      const r = form.getBoundingClientRect();

      over =
        r.top < window.innerHeight * 0.9 &&
        r.bottom > 0;
    }

    dock.classList.toggle("on", past && !over);

    dock.setAttribute(
      "aria-hidden",
      past && !over ? "false" : "true"
    );
  };

  at();

  bag.on(window, "scroll", at, { passive: true });
  bag.on(window, "resize", at);
}

/* ---------------- footer band: grid lights under the cursor ---------------- */

export function footerBand(bag: Bag) {
  const band = document.getElementById("ft-band");

  if (
    !band ||
    !mq("(hover:hover)") ||
    mq("(prefers-reduced-motion:reduce)")
  ) {
    return;
  }

  let x = 0;
  let y = 0;
  let queued = false;

  const paint = () => {
    queued = false;

    band.style.setProperty("--mx", x + "px");
    band.style.setProperty("--my", y + "px");
  };

  bag.on(band, "pointermove", (e: PointerEvent) => {
    const r = band.getBoundingClientRect();

    x = e.clientX - r.left;
    y = e.clientY - r.top;

    if (!queued) {
      queued = true;
      bag.raf(paint);
    }
  });

  bag.on(band, "pointerenter", () => {
    band.classList.add("lit");
  });

  bag.on(band, "pointerleave", () => {
    band.classList.remove("lit");
  });
}

/* ---------------- initialize homepage interactions ---------------- */

export function initHome(bag: Bag) {
  [
    hero,
    person,
    work,
    why,
    think,
    prompt,
    testimonials,
    fit,
    startForm,
    faq,
    stickyBar,
    ctaDock,
    footerBand,
  ].forEach((fn) => {
    try {
      fn(bag);
    } catch (err) {
      console.error("[home] " + fn.name + " failed", err);
    }
  });
}
