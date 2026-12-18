import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';

/** Fades an element in the first time it scrolls into view. Usage: <div appReveal [revealDelay]="0.1"> */
@Directive({
  selector: '[appReveal]',
  host: { class: 'reveal', '[style.--d]': 'revealDelay() + "s"' },
})
export class Reveal implements OnInit, OnDestroy {
  readonly revealDelay = input(0);
  private el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private io?: IntersectionObserver;

  ngOnInit() {
    this.io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          this.el.classList.add('in');
          this.io?.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    this.io.observe(this.el);
  }

  ngOnDestroy() {
    this.io?.disconnect();
  }
}
