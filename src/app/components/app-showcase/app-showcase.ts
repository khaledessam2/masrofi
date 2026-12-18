import { Component, inject } from '@angular/core';
import { ContentService } from '../../services/content.service';
import { Reveal } from '../../shared/directives/reveal';
import { Icon } from '../../shared/icon/icon';
import { SectionHeading } from '../../shared/section-heading/section-heading';

@Component({
  selector: 'app-app-showcase',
  imports: [Reveal, Icon, SectionHeading],
  templateUrl: './app-showcase.html',
  styleUrl: './app-showcase.css',
})
export class AppShowcase {
  protected points = inject(ContentService).appPoints;
}
