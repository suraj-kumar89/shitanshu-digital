/**
 * Small helpers that let the homepage behaviour be torn down cleanly when the
 * page unmounts (and survive React Strict Mode running effects twice in dev).
 */
export class Bag {
  private disposers: Array<() => void> = [];
  alive = true;

  add(fn: () => void) {
    this.disposers.push(fn);
  }

  on<K extends keyof HTMLElementEventMap>(
    el: EventTarget | null | undefined,
    type: K | string,
    fn: (e: any) => void,
    opts?: AddEventListenerOptions | boolean,
  ) {
    if (!el) return;
    el.addEventListener(type, fn, opts);
    this.add(() => el.removeEventListener(type, fn, opts));
  }

  timeout(fn: () => void, ms: number) {
    const id = window.setTimeout(() => this.alive && fn(), ms);
    this.add(() => window.clearTimeout(id));
    return id;
  }

  interval(fn: () => void, ms: number) {
    const id = window.setInterval(() => this.alive && fn(), ms);
    this.add(() => window.clearInterval(id));
    return id;
  }

  raf(fn: FrameRequestCallback) {
    const id = requestAnimationFrame((t) => this.alive && fn(t));
    this.add(() => cancelAnimationFrame(id));
    return id;
  }

  observe(cb: IntersectionObserverCallback, opts?: IntersectionObserverInit) {
    const io = new IntersectionObserver(cb, opts);
    this.add(() => io.disconnect());
    return io;
  }

  dispose() {
    this.alive = false;
    this.disposers.splice(0).reverse().forEach((d) => {
      try {
        d();
      } catch {
        /* element already gone */
      }
    });
  }
}

/**
 * Queries scoped to one section, mirroring the original scripts: ids are
 * written without their section prefix (byId("card") finds #person-card).
 */
export function section(id: string, prefix: string) {
  const root = document.getElementById(id);
  return {
    root,
    byId<T extends HTMLElement = HTMLElement>(name: string) {
      return (root?.querySelector("#" + prefix + name) as T | null) ?? null;
    },
    q<T extends Element = HTMLElement>(sel: string) {
      return (root?.querySelector(sel) as T | null) ?? null;
    },
    qa<T extends Element = HTMLElement>(sel: string) {
      return root ? (Array.from(root.querySelectorAll(sel)) as T[]) : [];
    },
  };
}

export const mq = (query: string) => window.matchMedia(query).matches;
