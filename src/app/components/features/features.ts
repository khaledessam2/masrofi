import { Component, inject, signal } from '@angular/core';
import { ContentService } from '../../services/content.service';
import { Reveal } from '../../shared/directives/reveal';
import { Icon } from '../../shared/icon/icon';
import { SectionHeading } from '../../shared/section-heading/section-heading';

@Component({
  selector: 'app-features',
  imports: [Reveal, Icon, SectionHeading],
  templateUrl: './features.html',
  styleUrl: './features.css',
})
export class Features {
  protected features = inject(ContentService).features;

  private opened = signal<ReadonlySet<string>>(new Set());
  protected isOpen(id: string) { return this.opened().has(id); }
  protected toggle(id: string) {
    const next = new Set(this.opened());
    next.has(id) ? next.delete(id) : next.add(id);
    this.opened.set(next);
  }
}
