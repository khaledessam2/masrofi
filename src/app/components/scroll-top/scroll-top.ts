import { Component, inject } from '@angular/core';
import { ScrollService } from '../../services/scroll.service';

@Component({
  selector: 'app-scroll-top',
  template: `<button [class.show]="scroll.y() > 600" (click)="scroll.scrollToTop()" aria-label="Back to top">↑</button>`,
  styleUrl: './scroll-top.css',
})
export class ScrollTop {
  protected scroll = inject(ScrollService);
}
