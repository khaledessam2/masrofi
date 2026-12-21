import { Component, DestroyRef, OnInit, effect, inject, signal } from '@angular/core';
import { SignupCounterService } from '../../services/signup-counter.service';
import { Reveal } from '../../shared/directives/reveal';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-signup-counter',
  imports: [Reveal, Icon],
  template: `
    @if (counter.count() !== null) {
      <section class="counter" aria-live="polite">
        <div class="wrap" appReveal>
          <app-icon name="star" class="spin" />
          <div class="num" [attr.aria-label]="counter.count() + ' families registered'">{{ shown().toLocaleString('en-US') }}</div>
          <p>families have already joined the Masroofi waitlist.<br><b>Be the next one!</b></p>
          <a href="#register" class="btn btn-yellow">Register now</a>
        </div>
      </section>
    }
  `,
  styleUrl: './signup-counter.css',
})
export class SignupCounter implements OnInit {
  protected counter = inject(SignupCounterService);
  protected shown = signal(0);
  private raf = 0;

  constructor() {
    // tween the displayed number whenever the real count changes
    effect(() => {
      const to = this.counter.count();
      if (to !== null) this.tween(to);
    });
    inject(DestroyRef).onDestroy(() => cancelAnimationFrame(this.raf));
  }

  ngOnInit() {
    this.counter.load();
  }

  private tween(to: number) {
    cancelAnimationFrame(this.raf);
    const from = this.shown(), t0 = performance.now(), d = 1200;
    const tick = (t: number) => {
      const p = Math.min((t - t0) / d, 1);
      this.shown.set(Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))));
      if (p < 1) this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
  }
}
