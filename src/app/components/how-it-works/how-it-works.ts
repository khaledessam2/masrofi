import { Component, ElementRef, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { ContentService } from '../../services/content.service';
import { Reveal } from '../../shared/directives/reveal';
import { SectionHeading } from '../../shared/section-heading/section-heading';

@Component({
  selector: 'app-how-it-works',
  imports: [Reveal, SectionHeading],
  templateUrl: './how-it-works.html',
  styleUrl: './how-it-works.css',
})
export class HowItWorks implements OnInit, OnDestroy {
  protected steps = inject(ContentService).steps;
  protected current = signal(0);
  protected userPicked = signal(false);
  protected sub = computed(
    () => 'Up and running in four simple steps.' + (this.userPicked() ? '' : ' Tap a step to explore.'),
  );

  private host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private timer?: ReturnType<typeof setInterval>;
  private io?: IntersectionObserver;

  ngOnInit() {
    // auto-advance only while the section is on screen and the user hasn't taken over
    this.io = new IntersectionObserver(([e]) => {
      clearInterval(this.timer);
      if (e.isIntersecting && !this.userPicked()) {
        this.timer = setInterval(() => this.current.update((c) => (c + 1) % this.steps.length), 2600);
      }
    }, { threshold: 0.4 });
    this.io.observe(this.host);
  }

  protected pick(i: number) {
    this.userPicked.set(true);
    clearInterval(this.timer);
    this.current.set(i);
  }

  ngOnDestroy() {
    clearInterval(this.timer);
    this.io?.disconnect();
  }
}
