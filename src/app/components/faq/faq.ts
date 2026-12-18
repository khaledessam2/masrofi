import { Component, inject, signal } from '@angular/core';
import { ContentService } from '../../services/content.service';
import { Reveal } from '../../shared/directives/reveal';
import { SectionHeading } from '../../shared/section-heading/section-heading';

@Component({
  selector: 'app-faq',
  imports: [Reveal, SectionHeading],
  templateUrl: './faq.html',
  styleUrl: './faq.css',
})
export class Faq {
  protected items = inject(ContentService).faqs;
  protected open = signal<number | null>(null);
  protected toggle(i: number) { this.open.update((o) => (o === i ? null : i)); }
}
