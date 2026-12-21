import { Injectable, signal } from '@angular/core';

/**
 * Shared "families registered" counter, stored on Abacus (free, no account needed).
 * https://abacus.jasoncameron.dev — GET /get/:ns/:key reads, GET /hit/:ns/:key increments.
 */
const API = 'https://abacus.jasoncameron.dev';
const NAMESPACE = 'mf-k7q2x9-signups';
const KEY = 'registrations';
/** Starting offset so the public number begins at 11365 (the stored counter already held 5). */
const BASE = 11360;

@Injectable({ providedIn: 'root' })
export class SignupCounterService {
  /** null until the first value arrives (or if the counter service can't be reached). */
  readonly count = signal<number | null>(null);

  async load(): Promise<void> {
    const v = await this.call('get');
    if (v !== null) this.count.set(BASE + v);
  }

  /** Adds one registration; falls back to a local +1 if the counter service is unreachable. */
  async increment(): Promise<void> {
    const v = await this.call('hit');
    if (v !== null) this.count.set(BASE + v);
    else this.count.update((c) => (c === null ? BASE + 1 : c + 1));
  }

  private async call(op: 'get' | 'hit'): Promise<number | null> {
    try {
      const res = await fetch(`${API}/${op}/${NAMESPACE}/${KEY}`);
      if (!res.ok) return null;
      const { value } = await res.json();
      return typeof value === 'number' ? value : null;
    } catch {
      return null;
    }
  }
}



