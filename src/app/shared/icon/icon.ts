import { Component, input } from '@angular/core';

/** Brand shapes. Size and colour come from the parent (width/height + `color`). */
@Component({
  selector: 'app-icon',
  template: `
    @switch (name()) {
      @case ('star') {
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <polygon fill="currentColor" points="50,0 58.4,29.7 85.4,14.6 70.3,41.6 100,50 70.3,58.4 85.4,85.4 58.4,70.3 50,100 41.6,70.3 14.6,85.4 29.7,58.4 0,50 29.7,41.6 14.6,14.6 41.6,29.7"/>
        </svg>
      }
      @case ('coin') {
        <svg viewBox="0 0 88 100" aria-hidden="true">
          <defs>
            <linearGradient id="coin-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="#F7E07A"/><stop offset="1" stop-color="#F6A93B"/>
            </linearGradient>
          </defs>
          <ellipse cx="44" cy="56" rx="30" ry="40" transform="rotate(12 44 56)" fill="#FBD963"/>
          <ellipse cx="38" cy="54" rx="30" ry="40" transform="rotate(12 38 54)" fill="url(#coin-gold)" stroke="#191919" stroke-width="3"/>
          <ellipse cx="38" cy="54" rx="21" ry="30" transform="rotate(12 38 54)" fill="none" stroke="#191919" stroke-width="3"/>
          <text x="38" y="66" text-anchor="middle" font-family="Helvetica Neue,Arial" font-weight="900" font-style="italic" font-size="32" fill="#191919">M</text>
          <polygon fill="#FBD963" transform="translate(68 2) scale(.16)" points="50,0 58.4,29.7 85.4,14.6 70.3,41.6 100,50 70.3,58.4 85.4,85.4 58.4,70.3 50,100 41.6,70.3 14.6,85.4 29.7,58.4 0,50 29.7,41.6 14.6,14.6 41.6,29.7"/>
        </svg>
      }
    }
  `,
  styles: `
    :host{display:inline-block;line-height:0}
    svg{width:100%;height:100%;display:block}
  `,
})
export class Icon {
  readonly name = input.required<'star' | 'coin'>();
}
