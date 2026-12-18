import { Component, inject } from '@angular/core';
import { ContentService } from '../../services/content.service';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-tagline-strip',
  imports: [Icon],
  template: `
    <div class="strip" aria-hidden="true">
      <div class="strip-inner">
        @for (t of taglines; track $index) {
          <span>{{ t }}</span><app-icon name="star" />
        }
      </div>
    </div>
  `,
  styleUrl: './tagline-strip.css',
})
export class TaglineStrip {
  private base = inject(ContentService).taglines;
  // repeated twice so the marquee loops seamlessly
  protected taglines = [...this.base, ...this.base];
}
