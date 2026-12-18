import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';

/** Counts a number up from 0 when it scrolls into view. Usage: <b [appCountUp]="24" suffix="/7"> */
@Directive({ selector: '[appCountUp]' })
export class CountUp implements OnInit, OnDestroy {
  readonly appCountUp = input.required<number>();
  readonly suffix = input('');
  private el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private io?: IntersectionObserver;

  ngOnInit() {
    this.el.textContent = '0';
    this.io = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      this.io?.disconnect();
      this.run();
    }, { threshold: 0.4 });
    this.io.observe(this.el);
  }

  private run() {
    const to = this.appCountUp(), suffix = this.suffix(), t0 = performance.now(), d = 1200;
    const tick = (t: number) => {
      const p = Math.min((t - t0) / d, 1);
      this.el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + (p === 1 ? suffix : '');
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  ngOnDestroy() {
    this.io?.disconnect();
  }
}
