import { Injectable, signal } from '@angular/core';

/** Tracks page scroll position, progress and the section currently in view. */
@Injectable({ providedIn: 'root' })
export class ScrollService {
  readonly y = signal(0);
  readonly progress = signal(0);
  readonly activeId = signal('');

  constructor() {
    addEventListener('scroll', () => this.update(), { passive: true });
    queueMicrotask(() => this.update());
  }

  scrollToTop() {
    scrollTo({ top: 0, behavior: 'smooth' });
  }

  private update() {
    const h = document.documentElement;
    this.y.set(h.scrollTop);
    const max = h.scrollHeight - h.clientHeight;
    this.progress.set(max > 0 ? (h.scrollTop / max) * 100 : 0);
    let cur = '';
    document.querySelectorAll('section[id]').forEach((s) => {
      if (s.getBoundingClientRect().top < 140) cur = s.id;
    });
    this.activeId.set(cur);
  }
}
