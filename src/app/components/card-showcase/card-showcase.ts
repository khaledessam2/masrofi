import { Component, computed, inject, signal } from '@angular/core';
import { CardColor } from '../../models';
import { CardThemeService } from '../../services/card-theme.service';
import { ContentService } from '../../services/content.service';
import { Reveal } from '../../shared/directives/reveal';
import { SectionHeading } from '../../shared/section-heading/section-heading';

@Component({
  selector: 'app-card-showcase',
  imports: [Reveal, SectionHeading],
  templateUrl: './card-showcase.html',
  styleUrl: './card-showcase.css',
})
export class CardShowcase {
  private theme = inject(CardThemeService);
  protected options = inject(ContentService).cardOptions;
  protected color = this.theme.color;
  protected details = signal(true);
  protected swapping = signal(false);
  protected tilt = signal('');

  private target = computed(() => this.theme.image(this.color(), this.details()));
  protected src = signal(this.target());
  protected alt = computed(() => {
    const name = this.options.find((o) => o.id === this.color())?.label.toLowerCase();
    return `Masroofi Visa Prepaid card, ${name}`;
  });

  constructor() {
    // warm the cache so swaps are instant
    for (const o of this.options) for (const d of [false, true]) new Image().src = this.theme.image(o.id, d);
  }

  protected pick(c: CardColor) {
    if (c === this.color()) return;
    this.color.set(c);
    this.swap();
  }

  protected toggleDetails() {
    this.details.update((d) => !d);
    this.swap();
  }

  private swap() {
    this.swapping.set(true);
    setTimeout(() => this.src.set(this.target()), 200);
  }

  protected onMove(e: PointerEvent) {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    this.tilt.set(`rotateY(${x * 22}deg) rotateX(${-y * 22}deg) scale(1.04)`);
  }
}
