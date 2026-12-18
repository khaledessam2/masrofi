import { Component, signal } from '@angular/core';
import { Reveal } from '../../shared/directives/reveal';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-hero',
  imports: [Reveal, Icon],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  protected transform = signal('');

  protected onMove(e: PointerEvent) {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    this.transform.set(`perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) scale(1.02)`);
  }
}
